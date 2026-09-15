*** Settings ***
Library    SeleniumLibrary
Resource   ../resources/variables.robot
Resource  ../resources/keywords.robot
Library    ../libraries/custom_library.py

*** Test Cases ***
Login
    Successful Login
    [Tags]  Login
    ${result}=    Calculate Discount    100    10

    
*** Test Cases ***
Successful Login Validate
    Login Successfully 
    [Tags]  Login

    # Validate Login Success
    Wait Until Element Is Visible    xpath=//h1    10s
    Element Text Should Be           xpath=//h1    Welcome!

    [Teardown]    Close Browser

