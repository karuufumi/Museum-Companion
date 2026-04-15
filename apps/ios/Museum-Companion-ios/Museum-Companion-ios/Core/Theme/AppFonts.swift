import SwiftUI

enum AppFonts {
    static func heading(_ size: CGFloat) -> Font {
        .custom("PlayfairDisplay-Bold", size: size)
    }
    
    static func headingMedium(_ size: CGFloat) -> Font {
        .custom("PlayfairDisplay-Medium", size: size)
    }
    
    static func body(_ size: CGFloat) -> Font {
        .custom("Inter-Regular", size: size)
    }
    
    static func medium(_ size: CGFloat) -> Font {
        .custom("Inter-Medium", size: size)
    }
    
    static func semibold(_ size: CGFloat) -> Font {
        .custom("Inter-SemiBold", size: size)
    }
    
    static func bold(_ size: CGFloat) -> Font {
        .custom("Inter-Bold", size: size)
    }
}
