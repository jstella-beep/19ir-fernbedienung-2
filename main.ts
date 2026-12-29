function car_back () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Back, car_speed)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Back, car_speed)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Back, car_speed)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Back, car_speed)
    direction = 1
    Running = 1
    mecanumRobotV2.setLed(LedCount.Left, LedState.OFF)
    mecanumRobotV2.setLed(LedCount.Right, LedState.OFF)
}
function car_left () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 75)
    basic.pause(200)
    if (direction == 0) {
        mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 75)
        mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 75)
    } else {
        mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 75)
        mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 75)
    }
    Running = 1
}
function car_forward () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, car_speed)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, car_speed)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, car_speed)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, car_speed)
    direction = 0
    Running = 1
    mecanumRobotV2.setLed(LedCount.Left, LedState.ON)
    mecanumRobotV2.setLed(LedCount.Right, LedState.ON)
}
function car_right_1 () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 75)
    basic.pause(250)
    if (direction == 0) {
        mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 75)
        mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 75)
    } else {
        mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 75)
        mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 75)
    }
    Running = 1
}
function car_left_1 () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 75)
    basic.pause(250)
    if (direction == 0) {
        mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 75)
        mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 75)
    } else {
        mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 75)
        mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 75)
    }
    Running = 1
}
function car_right () {
    mecanumRobotV2.Motor(LR.Upper_left, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Lower_left, MD.Forward, 75)
    mecanumRobotV2.Motor(LR.Upper_right, MD.Back, 75)
    mecanumRobotV2.Motor(LR.Lower_right, MD.Back, 75)
    basic.pause(200)
    if (direction == 0) {
        mecanumRobotV2.Motor(LR.Lower_right, MD.Forward, 75)
        mecanumRobotV2.Motor(LR.Upper_right, MD.Forward, 75)
    } else {
        mecanumRobotV2.Motor(LR.Lower_left, MD.Back, 75)
        mecanumRobotV2.Motor(LR.Upper_left, MD.Back, 75)
    }
    Running = 1
}
let distance_r = 0
let distance_1 = 0
let look = 0
let val2 = 0
let val = 0
let Running = 0
let car_speed = 0
let direction = 0
direction = 0
irRemote.connectInfrared(DigitalPin.P0)
mecanumRobotV2.setServo(90)
car_speed = 30
let distance = 100
mecanumRobotV2.state()
Running = 0
mecanumRobotV2.setLed(LedCount.Left, LedState.OFF)
mecanumRobotV2.setLed(LedCount.Right, LedState.OFF)
basic.forever(function () {
    val = irRemote.returnIrButton()
    if (val != 0) {
        if (val == 22) {
            car_speed = 20
        }
        if (val == 25) {
            car_speed = 30
        }
        if (val == 13) {
            car_speed = 50
        }
        val2 = val
        if (val2 == 70) {
            car_forward()
        } else if (val2 == 68) {
            car_left()
        } else if (val2 == 67) {
            car_right()
        } else if (val2 == 21) {
            car_back()
        } else if (val2 == 64) {
            mecanumRobotV2.state()
            Running = 0
            mecanumRobotV2.setLed(LedCount.Left, LedState.OFF)
            mecanumRobotV2.setLed(LedCount.Right, LedState.OFF)
        }
    }
    if (Running == 1) {
        if (look == 0) {
            mecanumRobotV2.setServo(70)
        }
        if (look == 1) {
            mecanumRobotV2.setServo(90)
        }
        if (look == 2) {
            mecanumRobotV2.setServo(120)
        }
        if (look == 3) {
            mecanumRobotV2.setServo(90)
        }
        basic.pause(100)
        if (look == 10) {
            look = 0
        } else {
            look = look + 1
        }
        distance = mecanumRobotV2.ultra()
        if (distance < 25) {
            car_back()
            basic.pause(100)
            mecanumRobotV2.state()
            mecanumRobotV2.setServo(180)
            basic.pause(500)
            distance_1 = mecanumRobotV2.ultra()
            basic.pause(500)
            mecanumRobotV2.setServo(0)
            basic.pause(500)
            distance_r = mecanumRobotV2.ultra()
            basic.pause(500)
            if (distance_1 > distance_r) {
                car_left_1()
                mecanumRobotV2.setServo(50)
                basic.pause(200)
            } else {
                car_right_1()
                mecanumRobotV2.setServo(120)
                basic.pause(200)
            }
            car_forward()
            look = 1
        } else {
        	
        }
    }
})
