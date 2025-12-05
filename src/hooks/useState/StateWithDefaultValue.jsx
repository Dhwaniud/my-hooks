import React, {useState} from "react";

export default function StateWithDefaultValue() {
    const [count, setCount] = useState(0)

    return (
        <div>
            <p>Count : {count} </p>
            <button onClick={(e) => setCount(count+1)}>Click me</button>
        </div>
    )
}