#include <inttypes.h>
#include <stdint.h>

#include "esp_err.h"
#include "esp_log.h"
#include "nvs.h"
#include "nvs_flash.h"

static const char *TAG = "lesson_06";

static void initialize_nvs(void)
{
    esp_err_t error = nvs_flash_init();
    if (error == ESP_ERR_NVS_NO_FREE_PAGES || error == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_LOGW(TAG, "NVS 分区需要重建，本次会清除已有 NVS 数据");
        ESP_ERROR_CHECK(nvs_flash_erase());
        error = nvs_flash_init();
    }
    ESP_ERROR_CHECK(error);
}

void app_main(void)
{
    initialize_nvs();

    nvs_handle_t handle;
    ESP_ERROR_CHECK(nvs_open("course", NVS_READWRITE, &handle));

    uint32_t boot_count = 0;
    esp_err_t error = nvs_get_u32(handle, "boot_count", &boot_count);
    if (error == ESP_ERR_NVS_NOT_FOUND) {
        ESP_LOGI(TAG, "首次运行，还没有 boot_count");
    } else {
        ESP_ERROR_CHECK(error);
    }

    ++boot_count;
    ESP_ERROR_CHECK(nvs_set_u32(handle, "boot_count", boot_count));
    ESP_ERROR_CHECK(nvs_commit(handle));
    nvs_close(handle);

    ESP_LOGI(TAG, "这是固件记录到的第 %" PRIu32 " 次启动", boot_count);
    ESP_LOGI(TAG, "按开发板 RESET/EN 键，计数应继续增加");
}
