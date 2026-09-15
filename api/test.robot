*** Settings ***
Library    SeleniumLibrary
Resource   ../resources/variables.robot
Resource  ../resources/keywords.robot

*** Test Cases ***
Login
    Successful Login
    
*** Test Cases ***
Successful Login Validate
    Login Successfully 

    # Validate Login Success
    Wait Until Element Is Visible    xpath=//h1    10s
    Element Text Should Be           xpath=//h1    Welcome!

    [Teardown]    Close Browser

