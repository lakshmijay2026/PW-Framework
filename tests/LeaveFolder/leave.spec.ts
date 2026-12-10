import {test,expect} from "@playwright/test"
import data from "../../testdata/leaveData.json"
import leave from "../../pages/leave"
import Login from "../../pages/login"
import dotenv from "dotenv"
import Leave from "../../pages/leave"

dotenv.config({override:true})
test.beforeEach(async({page})=>{
    let lp=new Login(page)
    await lp.loginMethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)
})
test.afterEach(async({page})=>{
    let lp=new Login(page)
    await lp.logoutMethod()
})
test("Add and Delete Leavetype",async({page})=>{
    let l=new Leave(page)
    await l.addDeleteLeaveMethod(data.name)
})
