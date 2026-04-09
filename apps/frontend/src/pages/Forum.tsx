import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForum } from '../hooks/useForum';
import { useAuth } from '../hooks/useAuth';
import { MessageSquare, ThumbsUp, Reply, Send, X, User, MapPin, Calendar, RefreshCw, Users } from 'lucide-react';

export default function Forum() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { createPost, getPosts, likePost, joinForum } = useForum();
  const [newPost, setNewPost] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  useEffect(() => {
    if (user) {
      joinForum(user.province);
    }
  }, [user, joinForum]);

  const { data: postsData, isLoading } = getPosts;

  const handleSubmitPost = async () => {
    if (!newPost.trim()) return;

    await createPost.mutateAsync({
      content: newPost,
      parentId: replyTo || undefined,
    });

    setNewPost('');
    setReplyTo(null);
  };

  const handleSubmitReply = async (parentId: string) => {
    if (!replyContent.trim()) return;

    await createPost.mutateAsync({
      content: replyContent,
      parentId,
    });

    setReplyContent('');
  };

  const handleLike = async (postId: string) => {
    await likePost.mutateAsync(postId);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <RefreshCw className="w-12 h-12 text-green-600 animate-spin mb-4" />
        <p className="text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }

  const posts = postsData?.data?.items || [];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl shadow-lg">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {t('forum.title')}
          </h1>
        </div>
        <p className="text-gray-600 mt-2 text-lg">Partilhe conhecimentos com a comunidade agrícola</p>
      </div>

      {/* Create Post */}
      <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="flex items-start space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder={t('forum.writePost')}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[100px] resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleSubmitPost}
            disabled={!newPost.trim() || createPost.isPending}
            className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send className="w-5 h-5" />
            <span>{t('forum.post')}</span>
          </button>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post: any) => (
          <div key={post.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{post.userName}</div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4" />
                    <span>{post.province}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.createdAt).toLocaleDateString('pt-AO')}</span>
              </div>
            </div>

            <p className="text-gray-700 mb-6 text-lg leading-relaxed">{post.content}</p>

            <div className="flex items-center space-x-6 text-sm">
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors px-4 py-2 rounded-lg hover:bg-purple-50"
              >
                <ThumbsUp className="w-5 h-5" />
                <span className="font-medium">{post.likes}</span>
              </button>
              <button
                onClick={() => setReplyTo(post.id)}
                className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors px-4 py-2 rounded-lg hover:bg-purple-50"
              >
                <Reply className="w-5 h-5" />
                <span className="font-medium">{t('forum.replies')} ({post.replies?.length || 0})</span>
              </button>
            </div>

            {/* Replies */}
            {post.replies && post.replies.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
                {post.replies.map((reply: any) => (
                  <div key={reply.id} className="pl-6 border-l-2 border-purple-200">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-semibold text-sm text-gray-900">{reply.userName}</span>
                      <span className="text-xs text-gray-500 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(reply.createdAt).toLocaleDateString('pt-AO')}</span>
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 pl-11">{reply.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Input */}
            {replyTo === post.id && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="Escreva sua resposta..."
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 min-h-[80px] resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 mb-3"
                    />
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => setReplyTo(null)}
                        className="px-6 py-2 rounded-xl font-medium text-gray-700 hover:bg-gray-100 transition-colors flex items-center space-x-2"
                      >
                        <X className="w-4 h-4" />
                        <span>{t('common.cancel')}</span>
                      </button>
                      <button
                        onClick={() => handleSubmitReply(post.id)}
                        disabled={!replyContent.trim()}
                        className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>{t('forum.post')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center text-gray-500 py-20">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-12 h-12 text-gray-400" />
          </div>
          <p className="text-lg font-medium">Ainda não há publicações. Seja o primeiro a partilhar!</p>
        </div>
      )}
    </div>
  );
}
