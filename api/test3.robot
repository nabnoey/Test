*** Settings ***
Library    RequestsLibrary
Resource   ../resources/variables.robot

*** Test Cases ***
Test API
    ${response}=    GET    ${BASE_URL}/posts/1

    ${body}=    Set Variable    ${response.json()}

    Should Be Equal As Integers    ${body}[id]        1
    Should Be Equal As Integers    ${body}[userId]    1
    Should Not Be Empty            ${body}[title]
    Should Not Be Empty            ${body}[body]
