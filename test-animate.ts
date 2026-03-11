import { animate, useMotionValue } from 'framer-motion';

// 测试用例
const x = useMotionValue(0);

// 这应该能工作，但实际上会报错
animate(x, 100, {
  duration: 0.25,
  ease: "outQuad"
});
