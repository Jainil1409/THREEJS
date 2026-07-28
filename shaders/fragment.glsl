uniform float uTime;

void main()
{
    float red = abs(sin(uTime));
    float green = abs(cos(uTime));

    gl_FragColor = vec4(
        red,
        green,
        1.0,
        1.0
    );
}