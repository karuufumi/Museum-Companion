import SwiftUI

struct AssistantFloatingChatView: View {
    var bottomPadding: CGFloat = 58

    @State private var viewModel = AssistantChatViewModel()
    @State private var isExpanded = false

    var body: some View {
        VStack(alignment: .trailing, spacing: 12) {
            if isExpanded {
                chatPanel
                    .offset(y: 64)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
            } else {
                Button {
                    withAnimation(.spring(response: 0.32, dampingFraction: 0.88)) {
                        isExpanded = true
                    }
                } label: {
                    Image(systemName: "sparkles")
                        .font(.system(size: 20, weight: .semibold))
                        .foregroundStyle(.white)
                        .frame(width: 56, height: 56)
                        .background(AppColors.title)
                        .clipShape(Circle())
                        .shadow(color: .black.opacity(0.18), radius: 12, x: 0, y: 6)
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.trailing, 18)
        .padding(.bottom, bottomPadding)
    }

    private var chatPanel: some View {
        VStack(spacing: 0) {
            header

            ScrollViewReader { proxy in
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 10) {
                        ForEach(viewModel.messages, id: \.id) { message in
                            messageRow(message)
                                .id(message.id)
                        }

                        if viewModel.isSending {
                            ProgressView()
                                .padding(.vertical, 8)
                        }

                        if let errorMessage = viewModel.errorMessage {
                            Text(errorMessage)
                                .font(AppFonts.body(12))
                                .foregroundStyle(.red)
                                .frame(maxWidth: .infinity, alignment: .leading)
                        }
                    }
                    .padding(14)
                }
                .frame(height: 220)
                .onChange(of: viewModel.messages.count) { _, _ in
                    scrollToLatestMessage(proxy)
                }
            }

            inputBar
        }
        .frame(width: 320)
        .background(AppColors.navBackground)
        .clipShape(RoundedRectangle(cornerRadius: 16))
        .overlay {
            RoundedRectangle(cornerRadius: 16)
                .stroke(AppColors.accent.opacity(0.35), lineWidth: 1)
        }
        .shadow(color: .black.opacity(0.18), radius: 18, x: 0, y: 10)
    }

    private var header: some View {
        HStack(spacing: 10) {
            Image(systemName: "sparkles")
                .foregroundStyle(AppColors.accent)

            VStack(alignment: .leading, spacing: 2) {
                Text("Museum Assistant")
                    .font(AppFonts.semibold(15))
                    .foregroundStyle(AppColors.title)

                Text("Ask about artworks or routes")
                    .font(AppFonts.body(11))
                    .foregroundStyle(AppColors.mutedText)
            }

            Spacer()

            Button {
                withAnimation(.spring(response: 0.32, dampingFraction: 0.88)) {
                    isExpanded = false
                }
            } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 13, weight: .bold))
                    .foregroundStyle(AppColors.title)
                    .frame(width: 30, height: 30)
                    .background(Color.white.opacity(0.75))
                    .clipShape(Circle())
            }
            .buttonStyle(.plain)
        }
        .padding(14)
        .background(AppColors.cardBackground)
    }

    private func messageRow(_ message: AssistantMessage) -> some View {
        let isUser = message.role == "user"

        return HStack {
            if isUser {
                Spacer(minLength: 32)
            }

            Text(message.content)
                .font(AppFonts.body(13))
                .foregroundStyle(isUser ? .white : AppColors.mutedText)
                .padding(.horizontal, 12)
                .padding(.vertical, 9)
                .background(isUser ? AppColors.title : AppColors.cardBackground)
                .clipShape(RoundedRectangle(cornerRadius: 12))

            if !isUser {
                Spacer(minLength: 32)
            }
        }
    }

    private var inputBar: some View {
        HStack(spacing: 8) {
            TextField("Ask something", text: $viewModel.draftMessage, axis: .vertical)
                .font(AppFonts.body(13))
                .lineLimit(1...3)
                .padding(.horizontal, 12)
                .padding(.vertical, 9)
                .background(AppColors.searchBackground)
                .clipShape(RoundedRectangle(cornerRadius: 10))

            Button {
                Task {
                    await viewModel.sendDraftMessage()
                }
            } label: {
                Image(systemName: "paperplane.fill")
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(.white)
                    .frame(width: 38, height: 38)
                    .background(AppColors.title)
                    .clipShape(Circle())
            }
            .buttonStyle(.plain)
            .disabled(viewModel.isSending)
        }
        .padding(12)
        .background(AppColors.navBackground)
    }

    private func scrollToLatestMessage(_ proxy: ScrollViewProxy) {
        guard let latestMessage = viewModel.messages.last else {
            return
        }

        withAnimation(.easeOut(duration: 0.2)) {
            proxy.scrollTo(latestMessage.id, anchor: .bottom)
        }
    }
}

#Preview {
    ZStack(alignment: .bottomTrailing) {
        AppColors.background.ignoresSafeArea()
        AssistantFloatingChatView()
    }
}
