import {test,expect} from "@playwright/test"
import data from '../../testdata/employeeData.json'
import Login from "../../pages/login"
import PIM from "../../pages/pim"

test.beforeEach(async({page})=>{
    let lp=new Login(page)
    await lp.loginMethod(process.env.URL!,process.env.USERNAME!,process.env.PASSWORD!)

})
test.afterEach(async({page})=>{
    let lp=new Login(page)
    await lp.logoutMethod()
})
test("EditorengeHRMPIM",async({page})=>{
    let p=new PIM(page)
    await p.savePIMMethod(data.editFname,data.editLname)
    await p.searchEmployeeMethod(data.editLname)
    await p.editPIMMethod(data.editFname,data.editLname,data.newName)
    await p.searchEmployeeMethod(data.editLname)
    await p.deleteEmployeeMethod(data.newName,data.editLname)
   
})