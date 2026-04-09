import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface ImportMetaEnv {
  VITE_SOCKET_URL?: string;
}

declare global {
  interface ImportMeta {
    env: ImportMetaEnv;
  }
}

export function useForum() {
  const queryClient = useQueryClient();
  const token = localStorage.getItem('accessToken');
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('new-post', () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    });

    return () => {
      newSocket.disconnect();
    };
  }, [queryClient]);

  const createPost = useMutation({
    mutationFn: async (data: { content: string; parentId?: string }) => {
      const response = await fetch('/api/forum/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const getPosts = useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const response = await fetch('/api/forum/posts');
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      return response.json();
    },
  });

  const likePost = useMutation({
    mutationFn: async (postId: string) => {
      const response = await fetch(`/api/forum/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to like post');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const joinForum = (province: string) => {
    socket?.emit('join-forum', province);
  };

  return { createPost, getPosts, likePost, joinForum, socket };
}
