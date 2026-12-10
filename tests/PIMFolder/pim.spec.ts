import {test,expect} from "@playwright/test"
import data from '../../testdata/employeeData.json'
import Login from "../../pages/login"
import PIM from "../../pages/pim"
import Login from "../../pages/login"
import dotenv from "dotenv"


test.beforeEach(async({page})=>{
    let lp=new Login(page)
    // console.log(process.env.URL!)
    // console.log(process.env.USERNAME!)
    // console.log(process.env.PASSWORD!)
    await lp.loginMethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)

})
test.afterEach(async({page})=>{
    let lp=new Login(page)
    await lp.logoutMethod()
})
test("orengeHRMPIM",async({page})=>{
    let p=new PIM(page)
    await p.savePIMMethod(data.firstname,data.lastname)
    // await p.savePIMMethod(data.firstname,data.lastname)
    await p.searchEmployeeMethod(data.lastname)
    await p.deleteEmployeeMethod(data.firstname,data.lastname)

    
})