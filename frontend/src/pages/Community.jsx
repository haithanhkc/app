import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { communityPosts } from '../mockData';
import { Heart, MessageCircle, Search, PenSquare, Clock } from 'lucide-react';
import { toast } from 'sonner';

const Community = () => {
  const [posts, setPosts] = useState(communityPosts);
  const [searchQuery, setSearchQuery] = useState('');
  const [newPost, setNewPost] = useState({ title: '', content: '', category: '' });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const categories = ['Tất cả', 'Tam cá nguyệt 1', 'Tam cá nguyệt 2', 'Tam cá nguyệt 3', 'Dinh dưỡng', 'Chuẩn bị sinh'];
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tất cả' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
    toast.success('Đã thích bài viết!');
  };

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) {
      toast.error('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    const post = {
      id: posts.length + 1,
      author: 'Bạn',
      avatar: 'https://ui-avatars.com/api/?name=Ban&background=ec4899&color=fff',
      week: 20,
      title: newPost.title,
      content: newPost.content,
      likes: 0,
      comments: 0,
      time: 'Vừa xong',
      category: newPost.category || 'Tất cả'
    };

    setPosts([post, ...posts]);
    setNewPost({ title: '', content: '', category: '' });
    setIsDialogOpen(false);
    toast.success('Đăng bài thành công!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">
              Cộng đồng mẹ bầu
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Kết nối, chia sẻ và học hỏi từ nhau
          </p>
        </div>

        {/* Search and Create */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm bài viết..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-pink-200 focus:border-pink-400 h-12"
            />
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white h-12 px-6">
                <PenSquare className="w-5 h-5 mr-2" />
                Viết bài mới
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl text-gray-800">Tạo bài viết mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <Input
                  placeholder="Tiêu đề bài viết"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="border-pink-200 focus:border-pink-400"
                />
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                  className="w-full p-2 border border-pink-200 rounded-md focus:outline-none focus:border-pink-400"
                >
                  <option value="">Chọn danh mục</option>
                  {categories.filter(c => c !== 'Tất cả').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <Textarea
                  placeholder="Nội dung bài viết..."
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  rows={6}
                  className="border-pink-200 focus:border-pink-400"
                />
                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Hủy
                  </Button>
                  <Button
                    onClick={handleCreatePost}
                    className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white"
                  >
                    Đăng bài
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Categories */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category
                ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white'
                : 'border-pink-200 text-gray-700 hover:bg-pink-50 hover:text-pink-600'
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <Card key={post.id} className="border-pink-100 shadow-md hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-12 h-12 border-2 border-pink-200">
                        <AvatarImage src={post.avatar} />
                        <AvatarFallback className="bg-pink-100 text-pink-600">
                          {post.author.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-gray-800">{post.author}</h3>
                          <Badge className="bg-pink-100 text-pink-700 hover:bg-pink-200">
                            Tuần {post.week}
                          </Badge>
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mt-1">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.time}
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-pink-300 text-pink-600">
                      {post.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">{post.title}</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>
                  <div className="flex items-center space-x-6 pt-4 border-t border-pink-100">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleLike(post.id)}
                      className="text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                    >
                      <Heart className="w-5 h-5 mr-2" />
                      {post.likes} Thích
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-pink-600 hover:bg-pink-50"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      {post.comments} Bình luận
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="border-pink-100 p-12">
              <div className="text-center text-gray-500">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-pink-300" />
                <p className="text-lg">Không tìm thấy bài viết nào</p>
              </div>
            </Card>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Community;