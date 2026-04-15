//
//  MapView.swift
//  Museum-Companion-ios
//
//  Created by karlpum on 15/4/26.
//

import SwiftUI

struct MapView: View {
    @State private var selectedBuilding: String = "Building 1"
    @State private var selectedFloor: String = "Floor 1"
    
    private let buildings = ["Building 1", "Building 2", "Building 3", "Yard"]
    private let floors = ["Floor 1", "Floor 2", "Floor 3"]
    
    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()
                
                VStack(alignment: .leading, spacing: 14) {
                    Text("Museum Map")
                        .font(AppFonts.semibold(18))
                        .foregroundStyle(AppColors.title)
                    
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(buildings, id: \.self) { building in
                                Button {
                                    selectedBuilding = building
                                } label: {
                                    Text(building)
                                        .font(AppFonts.body(12))
                                        .foregroundStyle(selectedBuilding == building ? .white : .gray)
                                        .padding(.horizontal, 12)
                                        .padding(.vertical, 6)
                                        .background(
                                            selectedBuilding == building
                                            ? AppColors.title
                                            : Color.gray.opacity(0.18)
                                        )
                                        .clipShape(Capsule())
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                    
                    Menu {
                        ForEach(floors, id: \.self) { floor in
                            Button(floor) {
                                selectedFloor = floor
                            }
                        }
                    } label: {
                        HStack {
                            Text(selectedFloor)
                                .font(AppFonts.body(13))
                            Image(systemName: "chevron.down")
                                .font(.system(size: 12))
                        }
                        .foregroundStyle(.black)
                        .padding(.horizontal, 12)
                        .frame(height: 30)
                        .background(Color.white.opacity(0.7))
                        .clipShape(RoundedRectangle(cornerRadius: 6))
                    }
                    
                    Text("POSTWAR ART OF 1975-1986")
                        .font(AppFonts.semibold(16))
                        .foregroundStyle(AppColors.title)
                        .padding(.top, 4)
                    
                    RoundedRectangle(cornerRadius: 16)
                        .fill(Color.white.opacity(0.55))
                        .overlay(
                            VStack(spacing: 10) {
                                Image(systemName: "map")
                                    .font(.system(size: 42))
                                    .foregroundStyle(.gray)
                                Text("Map placeholder")
                                    .font(AppFonts.body(14))
                                    .foregroundStyle(AppColors.mutedText)
                            }
                        )
                        .frame(maxWidth: .infinity)
                        .frame(height: 430)
                    
                    Spacer()
                }
                .padding(.horizontal, 24)
                .padding(.top, 24)
                .padding(.bottom, 110)
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }
}

#Preview {
    MapView()
}
