import { describe, expect, test } from "vitest"
import { newRobot, operateRobot } from "./robot"

describe("test robot creation", () => {
    test("test initial robot position", () => {
        const robot = newRobot()
        expect(robot).toEqual({ x: 0, y: 0, direction: "N" })
    })
})

describe("test robot unknown commands", () => {
    test("test empty command", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "" })
        expect(robotUpdated).toEqual(robot)
    })
    test("test ignore commands", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "AS1" })
        expect(robotUpdated).toEqual(robot)
    })
    test("test filter commands", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "#####_RM" })
        expect(robotUpdated).toEqual({ x: 1, y: 0, direction: "E" })
    })
})

describe("test robot left commands", () => {
    test("test left rotation from north", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "L" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "W" })
    })
    test("test left rotation from west", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "W" })
        const robotUpdated = operateRobot({ robot, commands: "L" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "S" })
    })
    test("test left rotation from south", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "S" })
        const robotUpdated = operateRobot({ robot, commands: "L" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "E" })
    })
    test("test left rotation from east", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "E" })
        const robotUpdated = operateRobot({ robot, commands: "L" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "N" })
    })

})

describe("test robot right commands", () => {
    test("test right rotation from north", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "R" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "E" })
    })
    test("test right rotation from west", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "W" })
        const robotUpdated = operateRobot({ robot, commands: "R" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "N" })
    })
    test("test right rotation from south", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "S" })
        const robotUpdated = operateRobot({ robot, commands: "R" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "W" })
    })
    test("test right rotation from east", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "E" })
        const robotUpdated = operateRobot({ robot, commands: "R" })
        expect(robotUpdated).toEqual({ x: 0, y: 0, direction: "S" })
    })
})

describe("test robot move commands", () => {
    test("test move robot from north", () => {
        const robot = newRobot()
        const robotUpdated = operateRobot({ robot, commands: "M" })
        expect(robotUpdated).toEqual({ x: 0, y: 1, direction: "N" })
    })
    test("test move robot from west", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "W" })
        const robotUpdated = operateRobot({ robot, commands: "M" })
        expect(robotUpdated).toEqual({ x: -1, y: 0, direction: "W" })
    })
    test("test move robot from south", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "S" })
        const robotUpdated = operateRobot({ robot, commands: "M" })
        expect(robotUpdated).toEqual({ x: 0, y: -1, direction: "S" })
    })
    test("test move robot from south", () => {
        const robot = newRobot({ x: 0, y: 0, direction: "E" })
        const robotUpdated = operateRobot({ robot, commands: "M" })
        expect(robotUpdated).toEqual({ x: 1, y: 0, direction: "E" })
    })
})

test("test robot set of commands", () => {
    const robot = newRobot()
    const robotUpdated = operateRobot({ robot, commands: "MMLMMLLMR" })
    expect(robotUpdated).toEqual({ x: -1, y: 2, direction: "S" })
})