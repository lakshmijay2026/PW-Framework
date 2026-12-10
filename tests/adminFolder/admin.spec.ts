import {test,expect} from "@playwright/test"
import data from "../../testdata/adminData.json"
import Admin from "../../pages/admin"
import dotenv from "dotenv"
import Login from "../../pages/login"


dotenv.config({override:true})
test.beforeEach(async({page})=>{
    let lp=new Login(page)
    await lp.loginMethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
})
test.afterEach(async({page})=>{
    let lp=new Login(page)
    await lp.logoutMethod()
})
test("add and delete admin data",async({page})=>{
let a=new Admin(page)
await a.addDeleteMethod(data.jobTitle)

})