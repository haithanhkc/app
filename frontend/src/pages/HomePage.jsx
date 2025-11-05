import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Heart, Calendar, Users, MessageCircle, Baby, CheckCircle } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Baby className="w-8 h-8 text-pink-500" />,
      title: 'Theo dõi thai kỳ',
      description: 'Cập nhật thông tin thai nhi theo tuần với hình ảnh và lời khuyên chi tiết',
      link: '/pregnancy-tracker'
    },
    {
      icon: <Calendar className="w-8 h-8 text-pink-500" />,
      title: 'Đặt lịch hẹn',
      description: 'Sắp xếp lịch khám thai, tư vấn với bác sĩ dễ dàng',
      link: '/appointments'
    },
    {
      icon: <Users className="w-8 h-8 text-pink-500" />,
      title: 'Cộng đồng mẹ bầu',
      description: 'Kết nối, chia sẻ kinh nghiệm với hàng nghìn mẹ bầu Việt',
      link: '/community'
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-pink-500" />,
      title: 'Tư vấn trực tuyến',
      description: 'Nhận giải đáp nhanh chóng cho các thắc mắc của bạn',
      link: '/chatbot'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Mẹ bầu tin dùng' },
    { number: '100+', label: 'Bác sĩ chuyên khoa' },
    { number: '1,000+', label: 'Bài viết hữu ích' },
    { number: '24/7', label: 'Hỗ trợ trực tuyến' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-50 via-white to-pink-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(236,72,153,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(236,72,153,0.05),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in slide-in-from-left duration-700">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">
                  Đồng hành
                </span>
                <br />
                <span className="text-gray-800">cùng mẹ bầu Việt</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Nơi cung cấp thông tin thai kỳ tin cậy, kết nối cộng đồng mẹ bầu và tư vấn chuyên sâu từ các chuyên gia.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg" 
                  onClick={() => navigate('/pregnancy-tracker')}
                  className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Bắt đầu theo dõi
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate('/community')}
                  className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg transition-all duration-300"
                >
                  Khám phá cộng đồng
                </Button>
              </div>
            </div>
            <div className="relative animate-in slide-in-from-right duration-700">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-200 to-pink-300 rounded-3xl opacity-20 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1457342813143-a1ae27448a82?w=800"
                alt="Mẹ bầu hạnh phúc"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-white shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Tính năng nổi bật
            </h2>
            <p className="text-xl text-gray-600">
              Mọi thứ bạn cần cho hành trình mang thai
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer border-pink-100 bg-white"
                onClick={() => navigate(feature.link)}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-200 to-pink-300 rounded-3xl opacity-20 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1583710457367-47de0ea21fef?w=800"
                alt="Mẹ và bé"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-800">
                Tại sao chọn BabyCenter VN?
              </h2>
              <div className="space-y-4">
                {[
                  'Thông tin được kiểm duyệt bởi bác sĩ chuyên khoa',
                  'Cộng đồng mẹ bầu Việt đông đảo và tích cực',
                  'Công cụ theo dõi thai kỳ chi tiết và dễ sử dụng',
                  'Tư vấn trực tuyến nhanh chóng và miễn phí',
                  'Nhắc nhở thông minh cho các cốt mốc quan trọng'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700 text-lg">{item}</p>
                  </div>
                ))}
              </div>
              <Button 
                size="lg"
                onClick={() => navigate('/register')}
                className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-6 text-lg mt-6"
              >
                Tham gia ngay
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-pink-500 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <Heart className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Sẵn sàng bắt đầu hành trình?
          </h2>
          <p className="text-xl text-pink-100 mb-8">
            Tham gia cùng hàng nghìn mẹ bầu Việt Nam ngay hôm nay
          </p>
          <Button 
            size="lg"
            onClick={() => navigate('/register')}
            className="bg-white text-pink-600 hover:bg-pink-50 px-12 py-6 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Đăng ký miễn phí
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;