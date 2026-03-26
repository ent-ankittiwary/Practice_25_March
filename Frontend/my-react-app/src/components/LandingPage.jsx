function LandingPage(){


    return(
        <div>
            <h1>This is the landing page</h1>
            <button onClick={()=>HandleLogout()}>
                Logout
            </button>
        </div>
    )

}

export default LandingPage;