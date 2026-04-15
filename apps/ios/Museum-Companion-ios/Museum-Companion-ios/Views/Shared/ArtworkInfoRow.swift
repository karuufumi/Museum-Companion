import SwiftUI

struct ArtworkInfoRow: View {
    let label: String
    let value: String
    
    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Text(label)
                .font(AppFonts.semibold(13))
                .foregroundStyle(AppColors.title)
                .frame(width: 78, alignment: .leading)
            
            Text(value)
                .font(AppFonts.body(13))
                .foregroundStyle(.black.opacity(0.85))
                .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}

#Preview {
    ArtworkInfoRow(label: "Artist", value: "Nguyễn Gia Trí")
        .padding()
        .background(AppColors.background)
}
