//
//  ProfileView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct ProfileView: View {
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                VStack(alignment: .leading, spacing: 22) {
                    Text("Profile")
                        .font(AppFonts.semibold(18))
                        .foregroundStyle(AppColors.title)
                    
                    HStack(spacing: 14) {
                        ZStack {
                            Circle()
                                .fill(Color.gray.opacity(0.25))
                                .frame(width: 48, height: 48)
                            
                            Image(systemName: "person.fill")
                                .font(.system(size: 24))
                                .foregroundStyle(.gray)
                        }
                        
                        VStack(alignment: .leading, spacing: 3) {
                            Text("NGUYEN VAN A")
                                .font(AppFonts.medium(22))
                                .foregroundStyle(.black)
                            
                            Text("NGUYENVANA@GMAIL.COM")
                                .font(AppFonts.body(10))
                                .foregroundStyle(AppColors.mutedText)
                            
                            Text("POINT: 1920")
                                .font(AppFonts.semibold(12))
                                .foregroundStyle(AppColors.title)
                        }
                    }
                    
                    VStack(alignment: .leading, spacing: 18) {
                        profileItem("Saved Items")
                        profileItem("Visit History")
                        profileItem("Rewards")
                        profileItem("Saved Tours")
                    }
                    .padding(.top, 8)
                    
                    Spacer()
                    
                    Button(action: {}) {
                        Text("Logout")
                            .font(AppFonts.bold(20))
                            .foregroundStyle(.white)
                            .frame(maxWidth: .infinity)
                            .frame(height: 34)
                            .background(Color.black.opacity(0.82))
                            .clipShape(RoundedRectangle(cornerRadius: 6))
                    }
                }
                .padding(.horizontal, 26)
                .padding(.top, 24)
                .padding(.bottom, 110)
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
    
    private func profileItem(_ title: String) -> some View {
        Text(title)
            .font(AppFonts.semibold(15))
            .foregroundStyle(.black.opacity(0.92))
    }
}

#Preview {
    ProfileView()
}
