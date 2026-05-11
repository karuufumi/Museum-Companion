//
//  Museum_Companion_iosUITests.swift
//  Museum-Companion-iosUITests
//
//  Created by karlpum on 14/4/26.
//

import XCTest

final class Museum_Companion_iosUITests: XCTestCase {

    override func setUpWithError() throws {
        // Put setup code here. This method is called before the invocation of each test method in the class.

        // In UI tests it is usually best to stop immediately when a failure occurs.
        continueAfterFailure = false

        // In UI tests it’s important to set the initial state - such as interface orientation - required for your tests before they run. The setUp method is a good place to do this.
    }

    override func tearDownWithError() throws {
        // Put teardown code here. This method is called after the invocation of each test method in the class.
    }

    @MainActor
    func testExample() throws {
        // UI tests must launch the application that they test.
        let app = XCUIApplication()
        app.launch()

        // Use XCTAssert and related functions to verify your tests produce the correct results.
        // XCUIAutomation Documentation
        // https://developer.apple.com/documentation/xcuiautomation
    }

    @MainActor
    func testGuestCanReachBackendBackedTabs() throws {
        let app = XCUIApplication()
        app.launch()

        tap("Login as guest", in: app)
        tap("I’m at the museum", in: app)
        tap("Skip", in: app)

        XCTAssertTrue(app.staticTexts["Recommendations"].waitForExistence(timeout: 8))

        let backendArtworkLoaded =
            app.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Portrait")).firstMatch
                .waitForExistence(timeout: 10) ||
            app.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Party Admission")).firstMatch
                .waitForExistence(timeout: 10) ||
            app.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Young Woman")).firstMatch
                .waitForExistence(timeout: 10)

        XCTAssertTrue(backendArtworkLoaded)

        tap("Search", in: app)
        XCTAssertTrue(
            app.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "History"))
                .firstMatch
                .waitForExistence(timeout: 8)
        )

        tap("Map", in: app)
        XCTAssertTrue(app.staticTexts["Museum Map"].waitForExistence(timeout: 8))
        XCTAssertTrue(app.staticTexts["FIRST FLOOR PLAN"].waitForExistence(timeout: 8))
    }

    @MainActor
    func testLaunchPerformance() throws {
        // This measures how long it takes to launch your application.
        measure(metrics: [XCTApplicationLaunchMetric()]) {
            XCUIApplication().launch()
        }
    }

    @MainActor
    private func tap(_ label: String, in app: XCUIApplication) {
        let element = app.buttons[label].firstMatch
        XCTAssertTrue(element.waitForExistence(timeout: 8), "Expected to find button: \(label)")
        let isHittable = NSPredicate(format: "isHittable == true")
        expectation(for: isHittable, evaluatedWith: element)
        waitForExpectations(timeout: 4)
        element.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
    }
}
