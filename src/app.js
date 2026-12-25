import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

//after succesfull db setup we head up to configure our app where we configure cookies nd all

const app=express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials: true
}))

//now data come from everywhere into the website so we need to configure the express so dat it accepts them properly

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))//learn abt it again properly
app.use(express.static("public"))//static is basically a public asset which stores public files nd all

app.use(cookieParser())//to read the cookies of the user

export {app}