uniform float uTime;

void main()
{
    vec3 newPosition = position;

    // move vertices up and down
    newPosition.y += sin(position.x * 5.0 + uTime) * 0.4;

    gl_Position =
    projectionMatrix *
    modelViewMatrix *
    vec4(newPosition,1.0);
}