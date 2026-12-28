#include <inttypes.h>
#include <stdio.h>

#include "esp_chip_info.h"
#include "esp_err.h"
#include "esp_flash.h"
#include "esp_idf_version.h"
#include "esp_log.h"

static const char *TAG = "lesson_00";

void app_main(void)
{
    esp_chip_info_t chip_info;
    uint32_t flash_size = 0;

    esp_chip_info(&chip_info);
    ESP_ERROR_CHECK(esp_flash_get_size(NULL, &flash_size));

    ESP_LOGI(TAG, "欢迎开始 ESP32 学习！");
    ESP_LOGI(TAG, "ESP-IDF 版本：%s", esp_get_idf_version());
    ESP_LOGI(TAG, "CPU 核心数：%d", chip_info.cores);
    ESP_LOGI(TAG, "芯片版本：%d", chip_info.revision);
    ESP_LOGI(TAG, "Flash 容量：%" PRIu32 " MB", flash_size / (1024U * 1024U));
    ESP_LOGI(TAG, "Wi-Fi：%s", (chip_info.features & CHIP_FEATURE_WIFI_BGN) ? "支持" : "不支持");
    ESP_LOGI(TAG, "Bluetooth Classic：%s", (chip_info.features & CHIP_FEATURE_BT) ? "支持" : "不支持");
    ESP_LOGI(TAG, "BLE：%s", (chip_info.features & CHIP_FEATURE_BLE) ? "支持" : "不支持");

    puts("\n下一步：打开 main/main.c，修改这段文字后重新 build、flash。\n");
}
