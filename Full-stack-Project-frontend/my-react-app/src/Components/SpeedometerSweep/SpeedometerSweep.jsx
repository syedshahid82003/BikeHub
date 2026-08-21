import { useEffect, useState, useRef } from "react"
import "./SpeedometerSweep.css"

const START_ANGLE = -120
const END_ANGLE   = 120
const TOTAL_TICKS = 13

function polar(cx, cy, r, angleDeg) {
    const rad = (angleDeg * Math.PI) / 180
    return { x: cx + r * Math.sin(rad), y: cy - r * Math.cos(rad) }
}

function easeOutBack(t) {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

function describeArc(cx, cy, r, startAngle, endAngle) {
    const s = polar(cx, cy, r, startAngle)
    const e = polar(cx, cy, r, endAngle)
    const large = endAngle - startAngle > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
}

export default function SpeedometerSweep({ name = "Rider", onComplete }) {
    const [phase, setPhase] = useState("in")   // in → sweep → hold → out → done
    const [angle, setAngle] = useState(START_ANGLE)
    const [speed, setSpeed] = useState(0)
    const [particles, setParticles] = useState([])
    const rafRef = useRef(null)

    // Phase timeline
    useEffect(() => {
        const t1 = setTimeout(() => setPhase("sweep"), 200)
        const t2 = setTimeout(() => setPhase("hold"),  1500)
        const t3 = setTimeout(() => setPhase("out"),   2200)
        const t4 = setTimeout(() => setPhase("done"),  2700)
        const t5 = setTimeout(() => onComplete?.(),    2750)
        return () => [t1, t2, t3, t4, t5].forEach(clearTimeout)
    }, [onComplete])

    // Needle + speed animation during sweep
    useEffect(() => {
        if (phase !== "sweep") return
        const start = performance.now()
        const duration = 1100

        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = easeOutBack(t)
            const a = START_ANGLE + (END_ANGLE - START_ANGLE) * Math.min(eased, 1)
            const clampedA = Math.max(START_ANGLE, Math.min(END_ANGLE, a))
            setAngle(clampedA)
            setSpeed(Math.round(((clampedA - START_ANGLE) / (END_ANGLE - START_ANGLE)) * 180))
            if (t < 1) rafRef.current = requestAnimationFrame(tick)
        }
        rafRef.current = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafRef.current)
    }, [phase])

    // Needle drop-back during hold
    useEffect(() => {
        if (phase !== "hold") return
        const target = START_ANGLE + (END_ANGLE - START_ANGLE) * 0.78
        const start = performance.now()
        const startAngle = angle
        const duration = 500

        const tick = (now) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = t < 0.5 ? 2*t*t : -1+(4-2*t)*t
            const a = startAngle + (target - startAngle) * eased
            setAngle(a)
            setSpeed(Math.round(((a - START_ANGLE) / (END_ANGLE - START_ANGLE)) * 180))
            if (t < 1) rafRef.current = requestAnimationFrame(tick)
        }
        rafRef.current = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafRef.current)
    }, [phase])

    // Spawn particles when sweep starts
    useEffect(() => {
        if (phase !== "sweep") return
        const pts = Array.from({ length: 12 }, (_, i) => ({
            id: i,
            x: 40 + Math.random() * 120,
            y: 40 + Math.random() * 120,
            dx: (Math.random() - 0.5) * 60,
            dy: (Math.random() - 0.5) * 60,
            size: 2 + Math.random() * 3,
            delay: Math.random() * 400,
        }))
        setParticles(pts)
    }, [phase])

    if (phase === "done") return null

    const cx = 110, cy = 110, outerR = 90, innerR = 78, trackR = 84

    const rad = (angle * Math.PI) / 180
    const needleX = cx + innerR * Math.sin(rad)
    const needleY = cy - innerR * Math.cos(rad)

    const litFraction = (angle - START_ANGLE) / (END_ANGLE - START_ANGLE)
    const hue = Math.round(20 + litFraction * 20) // orange → amber

    return (
        <div className={`spd-overlay spd-${phase}`}>

            {/* background glow blob */}
            <div className="spd-glow-blob" />

            {/* particles */}
            {particles.map(p => (
                <div
                    key={p.id}
                    className="spd-particle"
                    style={{
                        left: `calc(50% + ${p.x - 110}px)`,
                        top:  `calc(50% + ${p.y - 130}px)`,
                        width: p.size, height: p.size,
                        animationDelay: `${p.delay}ms`,
                        '--dx': `${p.dx}px`,
                        '--dy': `${p.dy}px`,
                    }}
                />
            ))}

            <div className="spd-card">

                {/* brand strip */}
                <div className="spd-brand">
                    <span className="spd-brand-bike">BIKE</span>
                    <span className="spd-brand-hub">HUB</span>
                </div>

                {/* SVG gauge */}
                <svg
                    className="spd-svg"
                    width="220" height="200"
                    viewBox="0 0 220 200"
                >
                    <defs>
                        <radialGradient id="gaugeGlow" cx="50%" cy="50%" r="50%">
                            <stop offset="0%"   stopColor={`hsl(${hue},100%,55%)`} stopOpacity="0.3" />
                            <stop offset="100%" stopColor={`hsl(${hue},100%,55%)`} stopOpacity="0" />
                        </radialGradient>
                        <filter id="neonBlur">
                            <feGaussianBlur stdDeviation="2.5" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                        <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%"   stopColor="#FF6B1A"/>
                            <stop offset="60%"  stopColor="#FF9E00"/>
                            <stop offset="100%" stopColor="#FFD23F"/>
                        </linearGradient>
                    </defs>

                    {/* outer ring */}
                    <circle cx={cx} cy={cy} r={outerR} fill="none" stroke="#1e2130" strokeWidth="3" />

                    {/* dim track */}
                    <path
                        d={describeArc(cx, cy, trackR, START_ANGLE, END_ANGLE)}
                        fill="none" stroke="#1e2130" strokeWidth="12" strokeLinecap="round"
                    />

                    {/* glow under lit arc */}
                    {angle > START_ANGLE && (
                        <path
                            d={describeArc(cx, cy, trackR, START_ANGLE, angle)}
                            fill="none"
                            stroke={`hsl(${hue},100%,60%)`}
                            strokeWidth="20"
                            strokeLinecap="round"
                            opacity="0.18"
                        />
                    )}

                    {/* lit arc */}
                    {angle > START_ANGLE && (
                        <path
                            d={describeArc(cx, cy, trackR, START_ANGLE, angle)}
                            fill="none"
                            stroke="url(#arcGrad)"
                            strokeWidth="12"
                            strokeLinecap="round"
                            filter="url(#neonBlur)"
                        />
                    )}

                    {/* tick marks */}
                    {Array.from({ length: TOTAL_TICKS }).map((_, i) => {
                        const a  = START_ANGLE + (i / (TOTAL_TICKS - 1)) * (END_ANGLE - START_ANGLE)
                        const isMajor = i % 3 === 0
                        const p1 = polar(cx, cy, isMajor ? 61 : 64, a)
                        const p2 = polar(cx, cy, isMajor ? 71 : 68, a)
                        const lit = a <= angle
                        return (
                            <line key={i}
                                x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
                                stroke={lit ? `hsl(${hue},100%,65%)` : "#2e3347"}
                                strokeWidth={isMajor ? 2.5 : 1.5}
                                strokeLinecap="round"
                            />
                        )
                    })}

                    {/* speed labels */}
                    {[0, 60, 120, 180].map((val, i) => {
                        const a = START_ANGLE + (val / 180) * (END_ANGLE - START_ANGLE)
                        const p = polar(cx, cy, 53, a)
                        return (
                            <text key={i} x={p.x} y={p.y + 4}
                                textAnchor="middle"
                                fontSize="8"
                                fill={val <= speed ? `hsl(${hue},80%,70%)` : "#3a4060"}
                                fontFamily="monospace"
                                fontWeight="bold"
                            >
                                {val}
                            </text>
                        )
                    })}

                    {/* needle shadow */}
                    <line
                        x1={cx} y1={cy}
                        x2={needleX + 1.5} y2={needleY + 1.5}
                        stroke="rgba(0,0,0,0.5)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                    />

                    {/* needle */}
                    <line
                        x1={cx} y1={cy}
                        x2={needleX} y2={needleY}
                        stroke={`hsl(${hue},100%,58%)`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        filter="url(#neonBlur)"
                    />

                    {/* center cap */}
                    <circle cx={cx} cy={cy} r="9" fill="#0d0f17" stroke={`hsl(${hue},80%,55%)`} strokeWidth="2.5"/>
                    <circle cx={cx} cy={cy} r="4" fill={`hsl(${hue},100%,65%)`}/>

                </svg>

                {/* speed readout */}
                <div className="spd-readout">
                    <span className="spd-speed">{speed}</span>
                    <span className="spd-unit">KM/H</span>
                </div>

                {/* divider */}
                <div className="spd-divider" />

                {/* welcome text */}
                <div className={`spd-welcome ${phase === "sweep" || phase === "hold" ? "spd-welcome--visible" : ""}`}>
                    Welcome back, <span>{name}</span> 🏍️
                </div>

                {/* sub text */}
                <div className={`spd-sub ${phase === "hold" ? "spd-sub--visible" : ""}`}>
                    Starting your ride...
                </div>

            </div>
        </div>
    )
}
