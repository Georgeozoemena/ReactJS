export default function Auth(){
    const isLogged = "Active"

    return(
        <>
            {
                isLogged === "Active" ? (<h1 className="light">Login</h1>) : (<h1 className="dark">Sign Up</h1>)
            }

            <h1></h1>
        </>
    )
}