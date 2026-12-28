#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#include "driver/gpio.h"
#include "esp_err.h"
#include "esp_http_server.h"
#include "esp_log.h"
#include "sdkconfig.h"

#include "wifi_connect.h"

static const char *TAG = "lesson_09";
static bool led_is_on;

static const char INDEX_HTML[] =
    "<!doctype html>"
    "<html lang='zh-CN'>"
    "<head>"
    "<meta charset='utf-8'>"
    "<meta name='viewport' content='width=device-width,initial-scale=1'>"
    "<title>ESP32 LED</title>"
    "<style>"
    "body{font-family:system-ui;max-width:520px;margin:60px auto;padding:0 20px;text-align:center;background:#f4f7fb;color:#18212f}"
    ".card{background:white;border-radius:18px;padding:32px;box-shadow:0 10px 30px #1f29371c}"
    "button{font-size:18px;margin:8px;padding:12px 22px;border:0;border-radius:10px;background:#2563eb;color:white}"
    "button.off{background:#64748b}.state{font-size:28px;font-weight:700}"
    "</style>"
    "</head>"
    "<body><main class='card'>"
    "<h1>ESP32 LED 控制台</h1>"
    "<p>当前状态：<span id='state' class='state'>读取中…</span></p>"
    "<button onclick=\"setLed('on')\">打开</button>"
    "<button class='off' onclick=\"setLed('off')\">关闭</button>"
    "<button onclick=\"setLed('toggle')\">切换</button>"
    "</main>"
    "<script>"
    "function render(data){document.getElementById('state').textContent=data.led?'已打开':'已关闭'}"
    "async function setLed(state){const r=await fetch('/api/led?state='+state);render(await r.json())}"
    "async function refresh(){const r=await fetch('/api/status');render(await r.json())}"
    "refresh();"
    "</script></body></html>";

static esp_err_t send_led_status(httpd_req_t *request)
{
    char json[32];
    snprintf(json, sizeof(json), "{\"led\":%s}", led_is_on ? "true" : "false");
    httpd_resp_set_type(request, "application/json; charset=utf-8");
    return httpd_resp_sendstr(request, json);
}

static esp_err_t root_get_handler(httpd_req_t *request)
{
    httpd_resp_set_type(request, "text/html; charset=utf-8");
    return httpd_resp_send(request, INDEX_HTML, HTTPD_RESP_USE_STRLEN);
}

static esp_err_t status_get_handler(httpd_req_t *request)
{
    return send_led_status(request);
}

static esp_err_t led_get_handler(httpd_req_t *request)
{
    char query[64] = {0};
    char requested_state[16] = {0};

    if (httpd_req_get_url_query_str(request, query, sizeof(query)) != ESP_OK ||
        httpd_query_key_value(query, "state", requested_state, sizeof(requested_state)) != ESP_OK) {
        return httpd_resp_send_err(request, HTTPD_400_BAD_REQUEST, "missing state query parameter");
    }

    if (strcmp(requested_state, "on") == 0) {
        led_is_on = true;
    } else if (strcmp(requested_state, "off") == 0) {
        led_is_on = false;
    } else if (strcmp(requested_state, "toggle") == 0) {
        led_is_on = !led_is_on;
    } else {
        return httpd_resp_send_err(request, HTTPD_400_BAD_REQUEST, "state must be on, off, or toggle");
    }

    const esp_err_t error = gpio_set_level((gpio_num_t)CONFIG_WEB_LED_GPIO, led_is_on);
    if (error != ESP_OK) {
        ESP_LOGE(TAG, "设置 LED 失败：%s", esp_err_to_name(error));
        return httpd_resp_send_err(request, HTTPD_500_INTERNAL_SERVER_ERROR, "failed to set GPIO");
    }

    ESP_LOGI(TAG, "客户端请求 LED %s", led_is_on ? "ON" : "OFF");
    return send_led_status(request);
}

static httpd_handle_t start_web_server(void)
{
    httpd_config_t server_config = HTTPD_DEFAULT_CONFIG();
    server_config.lru_purge_enable = true;

    httpd_handle_t server = NULL;
    if (httpd_start(&server, &server_config) != ESP_OK) {
        return NULL;
    }

    const httpd_uri_t root_route = {
        .uri = "/",
        .method = HTTP_GET,
        .handler = root_get_handler,
        .user_ctx = NULL,
    };
    const httpd_uri_t status_route = {
        .uri = "/api/status",
        .method = HTTP_GET,
        .handler = status_get_handler,
        .user_ctx = NULL,
    };
    const httpd_uri_t led_route = {
        .uri = "/api/led",
        .method = HTTP_GET,
        .handler = led_get_handler,
        .user_ctx = NULL,
    };

    ESP_ERROR_CHECK(httpd_register_uri_handler(server, &root_route));
    ESP_ERROR_CHECK(httpd_register_uri_handler(server, &status_route));
    ESP_ERROR_CHECK(httpd_register_uri_handler(server, &led_route));
    return server;
}

void app_main(void)
{
    gpio_config_t led_config = {
        .pin_bit_mask = 1ULL << CONFIG_WEB_LED_GPIO,
        .mode = GPIO_MODE_OUTPUT,
        .pull_up_en = GPIO_PULLUP_DISABLE,
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_DISABLE,
    };
    ESP_ERROR_CHECK(gpio_config(&led_config));
    ESP_ERROR_CHECK(gpio_set_level((gpio_num_t)CONFIG_WEB_LED_GPIO, 0));

    if (wifi_connect() != ESP_OK) {
        ESP_LOGE(TAG, "Wi-Fi 连接失败，Web Server 不会启动");
        return;
    }

    if (start_web_server() == NULL) {
        ESP_LOGE(TAG, "Web Server 启动失败");
        return;
    }

    ESP_LOGI(TAG, "Web Server 已启动：请在同一局域网中访问上方日志显示的 IPv4 地址");
}
