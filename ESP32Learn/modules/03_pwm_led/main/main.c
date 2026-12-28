#include <stdbool.h>
#include <stdint.h>

#include "driver/ledc.h"
#include "esp_err.h"
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "sdkconfig.h"

#define PWM_DUTY_BITS 13
#define PWM_MAX_DUTY ((1U << PWM_DUTY_BITS) - 1U)
#define PWM_STEP 128

static const char *TAG = "lesson_03";

static void set_led_duty(uint32_t duty)
{
    ESP_ERROR_CHECK(ledc_set_duty(LEDC_LOW_SPEED_MODE, LEDC_CHANNEL_0, duty));
    ESP_ERROR_CHECK(ledc_update_duty(LEDC_LOW_SPEED_MODE, LEDC_CHANNEL_0));
}

void app_main(void)
{
    ledc_timer_config_t timer_config = {
        .speed_mode = LEDC_LOW_SPEED_MODE,
        .duty_resolution = LEDC_TIMER_13_BIT,
        .timer_num = LEDC_TIMER_0,
        .freq_hz = CONFIG_PWM_FREQUENCY_HZ,
        .clk_cfg = LEDC_AUTO_CLK,
    };
    ESP_ERROR_CHECK(ledc_timer_config(&timer_config));

    ledc_channel_config_t channel_config = {
        .gpio_num = CONFIG_PWM_LED_GPIO,
        .speed_mode = LEDC_LOW_SPEED_MODE,
        .channel = LEDC_CHANNEL_0,
        .intr_type = LEDC_INTR_DISABLE,
        .timer_sel = LEDC_TIMER_0,
        .duty = 0,
        .hpoint = 0,
    };
    ESP_ERROR_CHECK(ledc_channel_config(&channel_config));

    ESP_LOGI(TAG, "GPIO%d 开始呼吸，PWM 频率 %d Hz", CONFIG_PWM_LED_GPIO, CONFIG_PWM_FREQUENCY_HZ);

    while (true) {
        for (uint32_t duty = 0; duty < PWM_MAX_DUTY; duty += PWM_STEP) {
            set_led_duty(duty);
            vTaskDelay(pdMS_TO_TICKS(15));
        }

        for (int duty = (int)PWM_MAX_DUTY; duty >= 0; duty -= PWM_STEP) {
            set_led_duty((uint32_t)duty);
            vTaskDelay(pdMS_TO_TICKS(15));
        }
    }
}
