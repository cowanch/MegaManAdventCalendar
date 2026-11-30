<script setup lang="ts">
    import { computed, ref, watch } from "vue";
    import gsap from "gsap";
    import type { IGameInfo } from "@/interfaces/IGameInfo";
    import type { IRobotMasterProfile } from "@/interfaces/IRobotMasterProfile";
    import { getSprite } from "@/utils/assetsLoader";
    import { getPortraitBorderWidth } from "@/utils/scaling";

    const emit = defineEmits(["anim-finished"]);

    interface Props {
        profile?: IRobotMasterProfile;
        gameInfo?: IGameInfo;
        position?: { left: number, top: number };
        originPosition?: { x: number, y: number };
    }

    const {
        profile,
        gameInfo,
        position,
        originPosition,
    } = defineProps<Props>();

    const spriteAnimFrame = ref<number>(0);

    const spriteSheet = computed(() => {
        return gameInfo ? getSprite(gameInfo.game) : undefined;
    });

    const backgroundPosition = computed(() => {
        if (profile && gameInfo) {
            const animFrames = profile?.animation || [];
            const frame = animFrames[spriteAnimFrame.value];
            if (frame != undefined) {
                const x = (frame % animFrames.length) * (profile.spriteWidth + 1);
                const y = gameInfo.index * (gameInfo.spriteHeight + 1);
                return `-${x}px -${y}px`;
            }
        }
        return "";
    });

    const spriteStyle = computed(() => {
        if (profile && gameInfo && position && spriteSheet.value) {
            const { left, top } = position;
            return {
                backgroundImage: `url(${spriteSheet.value})`,
                backgroundPosition: backgroundPosition.value,
                width: `${profile.spriteWidth}px`,
                height: `${gameInfo.spriteHeight}px`,
                left: `${left}px`,
                top: `${top}px`,
            }
        }
    });

    watch(
        () => profile,
        (profile) => {
        if (profile === undefined) {
            spriteAnimFrame.value = 0;
        }
    });

    function startAnimation() {
        const animLength = profile?.animation.length || 0;
        const animInterval = setInterval(() => {
            spriteAnimFrame.value = (spriteAnimFrame.value + 1);
            if (spriteAnimFrame.value == animLength - 1) {
                clearInterval(animInterval);
                emit("anim-finished");
            }
        }, 100);
    }

    function onBeforeEnter(el: any) {
        if (profile && gameInfo && position && originPosition) {
            const from = {
                x: originPosition.x - (profile.spriteWidth / 2) + profile.xOffset,
                y: originPosition.y - gameInfo.spriteHeight - getPortraitBorderWidth(),
            };
            gsap.set(el, {
                x: from.x - position.left,
                y: from.y - position.top,
            });
        }
    }

    function onEnter(el: any, done: () => void) {
        gsap.to(el, {
            x: 0,
            y: 0,
            duration: 1.5,
            ease: "power2.out",
            onComplete: done
        });
    }

    function onAfterEnter(el: any) {
        setTimeout(() => {
            startAnimation();
        }, 1000);
    }
</script>

<template>
    <Transition @before-enter="onBeforeEnter" @enter="onEnter" @after-enter="onAfterEnter">
        <div class="sprite" v-if="spriteStyle" :style="spriteStyle" />
    </Transition>
</template>

<style scoped>
    .sprite {
        margin: auto;
        position: absolute;
        z-index: 3;
    }
</style>
