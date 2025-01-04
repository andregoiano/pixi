import { Graphics, Sprite } from "@pixi/react";

import { Container } from "@pixi/react";
import { AppSize, Projectile } from "../../types";
import { Snowman } from "../../types";
import { SnowmanComponent } from "../Snowman";

interface Level2SceneProps {
    projectiles: Projectile[];
    snowmen: Snowman[];
    size: AppSize;
}

export const Level2Scene = ({ projectiles, snowmen, size }: Level2SceneProps) => {
  return (
        <Container>
            <Graphics
                draw={g => {
                    g.clear();
                    g.beginFill(0xFFFFFF);
                    
                    projectiles.forEach(p => {
                        if (p.active) {
                            g.drawCircle(p.x, p.y, 10);
                        }
                    });
                    
                   
                    g.endFill();
                }}
            />
            {snowmen.map((s, index) => (
                <SnowmanComponent key={index} snowman={s} />
            ))}
        </Container>
    );
}; 