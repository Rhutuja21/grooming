import {test} from "@playwright/test"

test("demo test",async({browser})=>{
    let context=await browser.newContext()
    let page=await context.newPage()
    await page.goto("htamon.in")


})

/**
 * fixtures--> page,browser,browserName,request,context
 */