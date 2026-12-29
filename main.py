angle = 45

def on_button_pressed_a():
    global angle
    angle = max(0, angle - 5)
    pins.servo_write_pin(AnalogPin.P0, angle)
    led.stop_animation()
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    global angle
    angle = min(180, angle + 5)
    pins.servo_write_pin(AnalogPin.P0, angle)
    led.stop_animation()
input.on_button_pressed(Button.B, on_button_pressed_b)

def on_forever():
    basic.show_number(angle)
basic.forever(on_forever)

pins.servo_write_pin(AnalogPin.P0, angle)