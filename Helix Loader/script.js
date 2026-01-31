const dna = document.getElementById("dna");
const total = 20;
let t = 0;
for (let i = 0; i < total; i++) {
const node = document.createElement("div");
node.className = "node";
dna.appendChild(node);
}
function animate() {
const nodes = document.querySelectorAll(".node");
nodes.forEach((node, i) => {
const angle = t + i * 0.4;
const x = Math.sin(angle) * 40;
const y = i * 14;
node.style.left = `calc(50% + ${x}px)`;
node.style.top = `${y}px`;
node.style.opacity = (Math.cos(angle) + 1) / 2 + 0.2;
});
t += 0.05;
requestAnimationFrame(animate);
}
animate();