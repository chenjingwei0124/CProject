#include <inttypes.h>
#include <stdio.h>

#include "esp_err.h"
#include "esp_http_client.h"
#include "esp_log.h"
#include "sdkconfig.h"

#include "wifi_connect.h"

static const char *TAG = "lesson_08";

static esp_err_t http_event_handler(esp_http_client_event_t *event)
{
    switch (event->event_id) {
    case HTTP_EVENT_ERROR:
        ESP_LOGE(TAG, "HTTP 连接发生错误");
        break;
    case HTTP_EVENT_ON_CONNECTED:
        ESP_LOGI(TAG, "TCP 连接已建立");
        break;
    case HTTP_EVENT_ON_HEADER:
        ESP_LOGI(TAG, "响应头：%s: %s", event->header_key, event->header_value);
        break;
    case HTTP_EVENT_ON_DATA:
        ESP_LOGI(TAG, "收到 %d 字节响应正文", event->data_len);
        printf("%.*s", event->data_len, (const char *)event->data);
        fflush(stdout);
        break;
    case HTTP_EVENT_ON_FINISH:
        printf("\n");
        ESP_LOGI(TAG, "响应接收完成");
        break;
    case HTTP_EVENT_DISCONNECTED:
        ESP_LOGI(TAG, "HTTP 连接已关闭");
        break;
    default:
        break;
    }
    return ESP_OK;
}

void app_main(void)
{
    ESP_LOGI(TAG, "先连接 Wi-Fi");
    if (wifi_connect() != ESP_OK) {
        ESP_LOGE(TAG, "Wi-Fi 连接失败，取消 HTTP 请求");
        return;
    }

    esp_http_client_config_t client_config = {
        .url = CONFIG_HTTP_REQUEST_URL,
        .event_handler = http_event_handler,
        .timeout_ms = 8000,
    };
    esp_http_client_handle_t client = esp_http_client_init(&client_config);
    if (client == NULL) {
        ESP_LOGE(TAG, "创建 HTTP 客户端失败");
        return;
    }

    ESP_LOGI(TAG, "GET %s", CONFIG_HTTP_REQUEST_URL);
    const esp_err_t error = esp_http_client_perform(client);
    if (error == ESP_OK) {
        ESP_LOGI(
            TAG,
            "状态码：%d，Content-Length：%" PRId64,
            esp_http_client_get_status_code(client),
            esp_http_client_get_content_length(client));
    } else {
        ESP_LOGE(TAG, "请求失败：%s", esp_err_to_name(error));
    }

    ESP_ERROR_CHECK(esp_http_client_cleanup(client));
}
