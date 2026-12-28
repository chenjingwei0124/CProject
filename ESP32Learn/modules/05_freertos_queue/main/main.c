#include <inttypes.h>
#include <stdbool.h>
#include <stdint.h>

#include "esp_log.h"
#include "esp_random.h"
#include "freertos/FreeRTOS.h"
#include "freertos/queue.h"
#include "freertos/task.h"

typedef struct {
    uint32_t sequence;
    int temperature_x10;
    int humidity_x10;
} sensor_sample_t;

static const char *TAG = "lesson_05";
static QueueHandle_t sample_queue;

static void sensor_task(void *argument)
{
    (void)argument;
    uint32_t sequence = 0;

    while (true) {
        sensor_sample_t sample = {
            .sequence = ++sequence,
            .temperature_x10 = 200 + (int)(esp_random() % 101U),
            .humidity_x10 = 400 + (int)(esp_random() % 201U),
        };

        if (xQueueSend(sample_queue, &sample, pdMS_TO_TICKS(100)) != pdTRUE) {
            ESP_LOGW(TAG, "队列已满，丢弃样本 #%" PRIu32, sample.sequence);
        }

        vTaskDelay(pdMS_TO_TICKS(1000));
    }
}

static void display_task(void *argument)
{
    (void)argument;
    sensor_sample_t sample;
    int32_t filtered_temperature_x10 = 0;
    bool has_previous_sample = false;

    while (true) {
        if (xQueueReceive(sample_queue, &sample, portMAX_DELAY) != pdTRUE) {
            continue;
        }

        if (!has_previous_sample) {
            filtered_temperature_x10 = sample.temperature_x10;
            has_previous_sample = true;
        } else {
            /* 简单低通滤波：新值占 1/4，历史值占 3/4。 */
            filtered_temperature_x10 =
                (filtered_temperature_x10 * 3 + sample.temperature_x10) / 4;
        }

        ESP_LOGI(
            TAG,
            "#%" PRIu32 " 温度 %d.%d °C，湿度 %d.%d %%，滤波温度 %" PRId32 ".%" PRId32 " °C",
            sample.sequence,
            sample.temperature_x10 / 10,
            sample.temperature_x10 % 10,
            sample.humidity_x10 / 10,
            sample.humidity_x10 % 10,
            filtered_temperature_x10 / 10,
            filtered_temperature_x10 % 10);
    }
}

void app_main(void)
{
    sample_queue = xQueueCreate(5, sizeof(sensor_sample_t));
    if (sample_queue == NULL) {
        ESP_LOGE(TAG, "创建队列失败");
        return;
    }

    if (xTaskCreate(sensor_task, "sensor_task", 3072, NULL, 5, NULL) != pdPASS) {
        ESP_LOGE(TAG, "创建采集任务失败");
        return;
    }

    if (xTaskCreate(display_task, "display_task", 3072, NULL, 5, NULL) != pdPASS) {
        ESP_LOGE(TAG, "创建显示任务失败");
        return;
    }

    ESP_LOGI(TAG, "两个任务已启动，队列负责按值复制结构体并同步任务");
}
