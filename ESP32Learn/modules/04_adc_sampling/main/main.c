#include <stdbool.h>
#include <stdint.h>

#include "esp_adc/adc_cali.h"
#include "esp_adc/adc_cali_scheme.h"
#include "esp_adc/adc_oneshot.h"
#include "esp_err.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "sdkconfig.h"

static const char *TAG = "lesson_04";
static const adc_atten_t ADC_ATTENUATION = ADC_ATTEN_DB_12;

static bool create_calibration(
    adc_unit_t unit,
    adc_channel_t channel,
    adc_cali_handle_t *handle)
{
    (void)channel;

#if ADC_CALI_SCHEME_CURVE_FITTING_SUPPORTED
    adc_cali_curve_fitting_config_t calibration_config = {
        .unit_id = unit,
        .chan = channel,
        .atten = ADC_ATTENUATION,
        .bitwidth = ADC_BITWIDTH_DEFAULT,
    };
    return adc_cali_create_scheme_curve_fitting(&calibration_config, handle) == ESP_OK;
#elif ADC_CALI_SCHEME_LINE_FITTING_SUPPORTED
    adc_cali_line_fitting_config_t calibration_config = {
        .unit_id = unit,
        .atten = ADC_ATTENUATION,
        .bitwidth = ADC_BITWIDTH_DEFAULT,
    };
    return adc_cali_create_scheme_line_fitting(&calibration_config, handle) == ESP_OK;
#else
    ESP_LOGW(TAG, "当前目标不支持代码中已知的 ADC 校准方案");
    return false;
#endif
}

void app_main(void)
{
    const adc_channel_t channel = (adc_channel_t)CONFIG_ADC_CHANNEL_NUMBER;
    adc_oneshot_unit_handle_t adc_handle;
    adc_cali_handle_t calibration_handle = NULL;

    adc_oneshot_unit_init_cfg_t unit_config = {
        .unit_id = ADC_UNIT_1,
        .ulp_mode = ADC_ULP_MODE_DISABLE,
    };
    ESP_ERROR_CHECK(adc_oneshot_new_unit(&unit_config, &adc_handle));

    adc_oneshot_chan_cfg_t channel_config = {
        .bitwidth = ADC_BITWIDTH_DEFAULT,
        .atten = ADC_ATTENUATION,
    };
    ESP_ERROR_CHECK(adc_oneshot_config_channel(adc_handle, channel, &channel_config));

    const bool calibrated = create_calibration(ADC_UNIT_1, channel, &calibration_handle);
    ESP_LOGI(TAG, "读取 ADC1 通道 %d；校准：%s", channel, calibrated ? "可用" : "不可用");

    while (true) {
        int64_t raw_sum = 0;

        for (int sample = 0; sample < CONFIG_ADC_SAMPLE_COUNT; ++sample) {
            int raw_value = 0;
            ESP_ERROR_CHECK(adc_oneshot_read(adc_handle, channel, &raw_value));
            raw_sum += raw_value;
        }

        const int raw_average = (int)(raw_sum / CONFIG_ADC_SAMPLE_COUNT);
        if (calibrated) {
            int voltage_mv = 0;
            ESP_ERROR_CHECK(adc_cali_raw_to_voltage(calibration_handle, raw_average, &voltage_mv));
            ESP_LOGI(TAG, "平均原始值：%d，校准电压：%d mV", raw_average, voltage_mv);
        } else {
            ESP_LOGI(TAG, "平均原始值：%d（未校准）", raw_average);
        }

        vTaskDelay(pdMS_TO_TICKS(1000));
    }
}
