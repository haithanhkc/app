import React, { useState, useRef, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { faqData } from '../mockData';
import { MessageCircle, Send, User, Bot } from 'lucide-react';
import { toast } from 'sonner';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Xin chào! Tôi là trợ lý ảo của BabyCenter VN. Tôi có thể giúp gì cho bạn hôm nay?',
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findAnswer = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    // Simple keyword matching
    for (const faq of faqData) {
      const keywords = faq.question.toLowerCase().split(' ');
      const matchCount = keywords.filter(keyword => lowerQuestion.includes(keyword)).length;
      
      if (matchCount >= 2) {
        return faq.answer;
      }
    }

    // Category-based suggestions
    if (lowerQuestion.includes('ăn') || lowerQuestion.includes('dinh dưỡng')) {
      return 'Bạn quan tâm về dinh dưỡng ạ? Dưới đây là một số lời khuyên: Bà bầu nên ăn đa dạng các nhóm thực phẩm bao gồm rau xanh, trái cây, protein, sữa và ngũ cốc. Nên uống vitamin trước sinh theo chỉ định bác sĩ. Bạn có câu hỏi cụ thể nào không?';
    }
    
    if (lowerQuestion.includes('tập') || lowerQuestion.includes('thể dục')) {
      return 'Về tập thể dục: Bà bầu có thể tập thể dục nhẹ nhàng như đi bộ, yoga, bơi lội. Nên tránh các môn thể thao mạnh hoặc có nguy cơ va chạm. Tham khảo bác sĩ trước khi bắt đầu bất kỳ chương trình tập luyện nào.';
    }

    if (lowerQuestion.includes('sinh') || lowerQuestion.includes('chuyển dạ')) {
      return 'Về sinh nở: Dấu hiệu chuyển dạ bao gồm co thắt đều đặn, vỡ ối, ra dịch nhầy có máu. Mỗi phương pháp sinh nở (thường hay mổ) đều có ưu nhược điểm riêng. Bác sĩ sẽ tư vấn phương pháp phù hợp nhất cho bạn.';
    }

    if (lowerQuestion.includes('thai động') || lowerQuestion.includes('đập')) {
      return 'Về thai động: Thường từ tuần 16-25, mẹ bầu sẽ cảm nhận được cử động của bé. Từ tuần 28, nên đếm thai động mỗi ngày, bình thường bé có ít nhất 10 cử động trong 2 giờ.';
    }

    return 'Tôi hiểu rằng bạn đang hỏi về "' + question + '". Tôi không chắc chắn về câu trả lời cụ thể cho câu hỏi này. Để có thông tin chính xác nhất, vui lòng tham khảo bác sĩ sản khoa hoặc liên hệ hotline của chúng tôi. Bạn có thể thử hỏi về các chủ đề như: dinh dưỡng, tập thể dục, sinh nở, hoặc thai động.';
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputMessage,
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      const answer = findAnswer(inputMessage);
      const botMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: answer,
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const quickQuestions = [
    'Bà bầu nên ăn gì?',
    'Có nên tập thể dục không?',
    'Dấu hiệu chuyển dạ là gì?',
    'Khi nào cảm nhận thai động?'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-500 to-pink-700 bg-clip-text text-transparent">
              Tư vấn trực tuyến
            </span>
          </h1>
          <p className="text-xl text-gray-600">
            Đặt câu hỏi và nhận giải đáp ngay lập tức
          </p>
        </div>

        {/* Chat Card */}
        <Card className="border-pink-100 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-t-lg">
            <CardTitle className="flex items-center text-xl">
              <MessageCircle className="w-6 h-6 mr-2" />
              Trợ lý ảo BabyCenter
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Messages Area */}
            <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-white">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start space-x-3 ${
                    message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <Avatar className={`w-10 h-10 ${
                    message.sender === 'bot' ? 'bg-pink-100' : 'bg-gray-100'
                  }`}>
                    <AvatarFallback>
                      {message.sender === 'bot' ? (
                        <Bot className="w-6 h-6 text-pink-600" />
                      ) : (
                        <User className="w-6 h-6 text-gray-600" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={`max-w-md px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-tr-none'
                        : 'bg-gray-100 text-gray-800 rounded-tl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.sender === 'user' ? 'text-pink-100' : 'text-gray-500'
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-3">
                  <Avatar className="w-10 h-10 bg-pink-100">
                    <AvatarFallback>
                      <Bot className="w-6 h-6 text-pink-600" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl rounded-tl-none">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            <div className="px-6 py-4 bg-gradient-to-br from-pink-50 to-white border-t border-pink-100">
              <p className="text-sm text-gray-600 mb-3 font-medium">Câu hỏi thường gặp:</p>
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputMessage(question);
                      setTimeout(() => handleSendMessage(), 100);
                    }}
                    className="border-pink-300 text-pink-600 hover:bg-pink-50 text-sm"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white border-t border-pink-100">
              <div className="flex space-x-3">
                <Input
                  placeholder="Nhập câu hỏi của bạn..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="border-pink-200 focus:border-pink-400"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-6"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 text-center">
            <strong>Lưu ý:</strong> Thông tin được cung cấp chỉ mang tính chất tham khảo. 
            Vui lòng tham khảo ý kiến bác sĩ sản khoa cho các quyết định y tế.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Chatbot;