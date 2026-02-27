import streamClient from "@/lib/Stream";

export const useCreateNewChat = () => {
  const createNewChat = async ({
    members,
    createdBy,
    groupName,
  }: {
    members: string[];
    createdBy: string;
    groupName?: string; // optional group name
  }) => {
    const isGroupChat = members.length > 2;

    //  Only check existing chat for 1-1 conversations
    if (!isGroupChat) {
      const existingChannels = await streamClient.queryChannels(
        {
          type: "messaging",
          members: { $eq: members },
        },
        { created_at: -1 },
        { limit: 1 }
      );

      if (existingChannels.length > 0) {
        const existingChannel = existingChannels[0];
        const channelMembers = Object.keys(
          existingChannel.state.members
        );

        if (
          channelMembers.length === 2 &&
          members.length === 2 &&
          members.every((member) =>
            channelMembers.includes(member)
          )
        ) {
          console.log("Existing 1-1 chat found");
          return existingChannel;
        }
      }
    }

    // Create new channel
    const channelId = `${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;

    try {
      const channelData: {
        members: string[];
        created_by_id: string;
        name?: string;
      } = {
        members,
        created_by_id: createdBy,
      };

      if (isGroupChat) {
        channelData.name =
          groupName || `Group Chat (${members.length} members)`;
      }

      const channel = streamClient.channel(
        isGroupChat ? "team" : "messaging",
        channelId,
        channelData
      );

      await channel.watch({ presence: true });

      return channel;
    } catch (error) {
      console.error("Error creating chat:", error);
      throw error;
    }
  };

  return  createNewChat;
};