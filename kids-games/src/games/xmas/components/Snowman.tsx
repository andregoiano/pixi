import { Sprite } from "@pixi/react"
import { Snowman } from "../types"

interface SnowmanProps {
    snowman: Snowman
}

export const SnowmanComponent = ({ snowman }: SnowmanProps) => {
    return (
        <Sprite image='/images/Santa_Claus_Snowman_PNG.png' x={snowman.x} y={snowman.y} width={50} height={70} />
    )
}