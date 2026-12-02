import { useState } from "react"

export default function Greet(){
    const [user, setUser] = useState('User')

    return (
        <>
            <h1>Hello, {user}</h1>
            <button style={{
                backgroundColor: "red",
                color: "white",
                padding: "12px 32px",
                marginTop: "24px"
            }} onClick={()=>{
                setUser("George")
            }}>Change Name</button>
        </>
)
}