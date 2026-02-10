import { useEffect, useState } from "react"
import slider from "/slider.avif"
import slider2 from "/slider2.avif"
import slider3 from "/slider3.avif"
import slider4 from "/slider4.avif"
import slider5 from "/slider5.avif"
import slider6 from "/slider6.avif"
import slider7 from "/slider7.avif"
import slider8 from "/slider8.avif"

const Carousel = () => {
    const slides = [
        slider,
        slider2,
        slider3,
        slider4,
        slider5,
        slider6,
        slider7,
        slider8,
    ]

    const [curr, setCurr] = useState(0)

    useEffect(() => {
        const slideInterval = setInterval(next, 3000)
        return () => clearInterval(slideInterval)
    } , [])

    const prev = () => setCurr(curr => curr === 0 ? slides.length -1 : curr -1)
    const next = () => setCurr(curr => curr === slides.length -1 ? 0 : curr +1)
    

  return (
    <main className="flex justify-center">
        <div className="overflow-hidden max-w-250 relative">
            <div className="flex transition-transform ease-out duration-500" style={{transform : `translateX(-${curr * 100}%)`}}>
                {slides.map((s) => (
                <img src={s} alt="offer image failed" />
                ))}
            </div>
            <img onClick={prev} className="absolute top-[48%] left-0 w-8 hover:bg-white/60 rotate-180 bg-black/20 p-2 rounded-l-full" src="/arrow.png" alt="forward" />
            <img onClick={next} className="absolute top-[48%] right-0 w-8 hover:bg-white/60 bg-black/20 p-2 rounded-l-full" src="/arrow.png" alt="backward" />
            <div className="absolute bottom-4 left-0 right-0">
                <div className="flex items-center justify-center gap-2">
                    {slides.map((_, i)=>(
                        <div className={`transition-all w-3 h-3 bg-white rounded-full ${curr === i ? "p-2": "bg-white/50"}`}></div>
                    ))}
                </div>
            </div>
        </div>
        <img src="/side-img.png" alt="side-image" />
    </main>
  )
}

export default Carousel
