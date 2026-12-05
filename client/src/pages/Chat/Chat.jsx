import MainLayout from "../../components/layout/MainLayout";
import ChatSidebar from "../../components/chat/ChatSidebar";
import ChatMessages from "../../components/chat/ChatMessages";
import ChatHeader from "../../components/chat/ChatHeader";
import ChatInput from "../../components/chat/ChatInput";

import { useState } from "react";
import chats from "../../data/chats";

function Chat() {

    const [chatList, setChatList] = useState(chats);

    const [selectedChatId, setSelectedChatId] = useState(chats[0].id);

    const selectedChat = chatList.find(
        (chat) => chat.id === selectedChatId
    );

    const handleSendMessage = (messageText) => {

        const newMessage = {
            id: Date.now(),
            sender: "customer",
            text: messageText,
            time: "Now",
        };

        const updatedChatList = chatList.map((chat) => {

            if (chat.id === selectedChatId) {

                return {
                    ...chat,
                    messages: [...chat.messages, newMessage],
                    lastMessage: messageText,
                    time: "Now",
                };

            }

            return chat;

        });

        setChatList(updatedChatList);

    };

    return (
        <MainLayout>

            <section className="bg-gray-100 h-[90vh]">

                <div className="max-w-7xl mx-auto h-full bg-white rounded-2xl shadow-xl overflow-hidden flex">

                    <ChatSidebar
                        chats={chatList}
                        selectedChat={selectedChat}
                        setSelectedChatId={setSelectedChatId}
                    />

                    <div className="flex-1 flex flex-col">

                        <ChatHeader
                            selectedChat={selectedChat}
                        />

                        <ChatMessages
                            messages={selectedChat.messages}
                        />

                        <ChatInput
                            onSendMessage={handleSendMessage}
                        />

                    </div>

                </div>

            </section>

        </MainLayout>
    );
}

export default Chat;