#include <stdbool.h>
#include <stdint.h>

#include "driver/gpio.h"
#include "esp_err.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/queue.h"
#include "freertos/task.h"
#include "sdkconfig.h"

static const char *TAG = "lesson_02";
static QueueHandle_t button_event_queue;

static void IRAM_ATTR button_isr_handler(void *argument)
{
    const uint32_t gpio_number = (uint32_t)(uintptr_t)argument;
    BaseType_t should_yield = pdFALSE;

    xQueueSendFromISR(button_event_queue, &gpio_number, &should_yield);
    if (should_yield == pdTRUE) {
        portYIELD_FROM_ISR();
    }
}

static void button_task(void *argument)
{
    (void)argument;
    uint32_t gpio_number;
    bool led_on = false;

    while (true) {
        if (xQueueReceive(button_event_queue, &gpio_number, portMAX_DELAY) != pdTRUE) {
            continue;
        }

        /* 中断里只投递事件；延时、读引脚和日志都放在普通任务中。 */
        vTaskDelay(pdMS_TO_TICKS(CONFIG_BUTTON_DEBOUNCE_MS));
        if (gpio_get_level((gpio_num_t)gpio_number) != 0) {
            continue;
        }

        led_on = !led_on;
        ESP_ERROR_CHECK(gpio_set_level((gpio_num_t)CONFIG_BUTTON_LED_GPIO, led_on));
        ESP_LOGI(TAG, "确认一次按键，LED %s", led_on ? "ON" : "OFF");

        /* 等待释放，保证一次完整按压只切换一次。 */
        while (gpio_get_level((gpio_num_t)gpio_number) == 0) {
            vTaskDelay(pdMS_TO_TICKS(10));
        }
    }
}

void app_main(void)
{
    const gpio_num_t button_gpio = (gpio_num_t)CONFIG_BUTTON_GPIO;
    const gpio_num_t led_gpio = (gpio_num_t)CONFIG_BUTTON_LED_GPIO;

    gpio_config_t led_config = {
        .pin_bit_mask = 1ULL << led_gpio,
        .mode = GPIO_MODE_OUTPUT,
        .pull_up_en = GPIO_PULLUP_DISABLE,
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_DISABLE,
    };
    ESP_ERROR_CHECK(gpio_config(&led_config));
    ESP_ERROR_CHECK(gpio_set_level(led_gpio, 0));

    gpio_config_t button_config = {
        .pin_bit_mask = 1ULL << button_gpio,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE,
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_NEGEDGE,
    };
    ESP_ERROR_CHECK(gpio_config(&button_config));

    button_event_queue = xQueueCreate(10, sizeof(uint32_t));
    if (button_event_queue == NULL) {
        ESP_LOGE(TAG, "无法创建按键事件队列");
        return;
    }

    ESP_ERROR_CHECK(gpio_install_isr_service(0));
    ESP_ERROR_CHECK(gpio_isr_handler_add(
        button_gpio,
        button_isr_handler,
        (void *)(uintptr_t)button_gpio));

    if (xTaskCreate(button_task, "button_task", 3072, NULL, 10, NULL) != pdPASS) {
        ESP_LOGE(TAG, "无法创建按键任务");
        return;
    }

    ESP_LOGI(TAG, "按下 GPIO%d 上的低电平按键来切换 GPIO%d", button_gpio, led_gpio);
}
