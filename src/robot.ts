type Direction = "N" | "W" | "S" | "E"
type Robot = { x: number, y: number, direction: Direction }

export const newRobot = (robot: Robot = { x: 0, y: 0, direction: "N" }): Robot => robot

const LEFT_ROTATION: Record<Direction, Direction> = { N: "W", W: "S", S: "E", E: "N" }
const RIGHT_ROTATION: Record<Direction, Direction> = { N: "E", E: "S", S: "W", W: "N" }
const MOVEMENT_X: Record<Direction, number> = { N: 0, E: 1, S: 0, W: -1 }
const MOVEMENT_Y: Record<Direction, number> = { N: 1, E: 0, S: -1, W: 0 }

type OperateRobotInput = { robot: Robot, commands: string }
export const operateRobot = ({ robot, commands }: OperateRobotInput): Robot => {
    if (!commands.length) return robot
    const commandsArray = commands.split("")
    console.log({ commandsArray })
    const lastRobotUpdate = commandsArray.reduce((acu, cur): Robot => {
        console.log({ acu, cur })
        if (cur === "L") return { ...acu, direction: LEFT_ROTATION[acu.direction] }
        if (cur === "R") return { ...acu, direction: RIGHT_ROTATION[acu.direction] }
        if (cur === "M") return { ...acu, x: acu.x + MOVEMENT_X[acu.direction], y: acu.y + MOVEMENT_Y[acu.direction] }
        return acu
    }, robot)

    return lastRobotUpdate
}