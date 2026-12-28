# 01 - GPIO 闪灯

目标：学习数字输出、GPIO 配置和 FreeRTOS 延时。

默认使用 GPIO2。若开发板没有普通板载 LED，按下列方式外接：

```text
GPIO2 ── 330 Ω 电阻 ── LED 长脚
GND   ───────────────── LED 短脚
```

先通过 `idf.py menuconfig` 打开 `ESP32Learn course configuration`，确认 LED 引脚和闪烁周期，再执行：

```sh
idf.py build
idf.py -p PORT flash monitor
```

核心点：`vTaskDelay()` 会让当前任务进入阻塞状态，让出 CPU；空循环延时既不准确又浪费处理器时间。

练习：

1. 把周期改为 200 ms 和 2000 ms；
2. 让 LED 快闪两次、停顿一秒，循环重复；
3. 如果你的 LED 是低电平点亮，增加一个 `LED_ACTIVE_LEVEL` 配置并正确反转电平。
