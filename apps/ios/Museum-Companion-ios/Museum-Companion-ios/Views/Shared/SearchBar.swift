import SwiftUI

struct SearchBar: View {
    @Binding var text: String
    var placeholder: String = "What interest you today?"
    
    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: "magnifyingglass")
                .font(.system(size: 18))
                .foregroundStyle(.black.opacity(0.7))
            
            TextField(placeholder, text: $text)
                .font(AppFonts.medium(17))
                .foregroundStyle(.black)
        }
        .padding(.horizontal, 16)
        .frame(height: 50)
        .background(Color(red: 0.86, green: 0.86, blue: 0.86))
        .clipShape(Capsule())
    }
}
