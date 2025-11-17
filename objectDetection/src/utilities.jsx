export const drawRect = (detections,ctx) =>{
    detections.forEach(predicition =>{
        const[x,y,width,height]= predicition['bbox'];
        const text = predicition['class'];

        //style
        const color = 'green'
        ctx.strokeSylt = color
        ctx.font = '25px Arial'
        ctx.fillStyle = color

        //rectangel and text
        ctx.beginPath()
        ctx.fillText(text,x,y)
        ctx.rect(x,y,width,height)
        ctx.stroke()
    })
}