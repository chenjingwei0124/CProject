MODULE ?= 00_hello_world
PORT ?=
TARGET ?= esp32
MODULE_DIR := modules/$(MODULE)
PORT_ARG := $(if $(PORT),-p $(PORT),)

.PHONY: help list check configure menuconfig build flash monitor flash-monitor fullclean

help:
	@echo "make list"
	@echo "make configure MODULE=01_gpio_blink"
	@echo "make build MODULE=01_gpio_blink"
	@echo "make flash MODULE=01_gpio_blink PORT=/dev/cu.xxx"
	@echo "make monitor MODULE=01_gpio_blink PORT=/dev/cu.xxx"

list:
	@find modules -mindepth 1 -maxdepth 1 -type d -print | sort

check:
	@MODULE="$(MODULE)" ./tools/check_layout.sh

configure: check
	@cd "$(MODULE_DIR)" && idf.py set-target "$(TARGET)"

menuconfig: check
	@cd "$(MODULE_DIR)" && idf.py menuconfig

build: check
	@cd "$(MODULE_DIR)" && idf.py build

flash: check
	@cd "$(MODULE_DIR)" && idf.py $(PORT_ARG) flash

monitor: check
	@cd "$(MODULE_DIR)" && idf.py $(PORT_ARG) monitor

flash-monitor: check
	@cd "$(MODULE_DIR)" && idf.py $(PORT_ARG) flash monitor

fullclean: check
	@cd "$(MODULE_DIR)" && idf.py fullclean
