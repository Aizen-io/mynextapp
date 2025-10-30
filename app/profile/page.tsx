"use client"

import { useState } from "react"

const page = () => {
    const [count, setCount] = useState(0);

    return (
        <div className="flex flex-col items-center h-screen gap-1 justify-center">
            <div className="caret-amber-500">COUNTER</div>
            <button
                className="bg-amber-50 rounded-2xl border-amber-950 w-full text-amber-950"
                onClick={() => setCount(count + 1)}
            >click</button>
            <h1>{count}</h1>
        </div>
    )
}

export default page