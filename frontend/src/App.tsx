import { useState, useEffect } from 'react';
import './App.css';
import { douyinApi, contentApi } from './api';

type Persona = { key: string; label: string };

function App() {
  const [douyinUrl, setDouyinUrl] = useState('');
  const [extractedTitle, setExtractedTitle] = useState('');
  const [extractedContent, setExtractedContent] = useState('');
  const [rewrittenContent, setRewrittenContent] = useState('');
  const [titles, setTitles] = useState<string[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [selectedStyle, setSelectedStyle] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [personasLoading, setPersonasLoading] = useState(false);

  useEffect(() => {
    loadPersonas();
  }, []);

  const loadPersonas = async () => {
    setPersonasLoading(true);
    try {
      const response = await contentApi.getPersonas();
      const personaList = Object.entries(response.data.personas).map(([key, label]) => ({
        key,
        label: label as string,
      }));
      setPersonas(personaList);
    } catch (error) {
      console.error('加载人设模板失败:', error);
    } finally {
      setPersonasLoading(false);
    }
  };

  const handleExtract = async () => {
    if (!douyinUrl) return;
    setLoading(true);
    try {
      const response = await douyinApi.extract(douyinUrl);
      setExtractedTitle(response.data.title);
      setExtractedContent(response.data.content);
    } catch (error) {
      console.error('提取文案失败:', error);
      alert('提取文案失败，请检查链接是否正确');
    } finally {
      setLoading(false);
    }
  };

  const handleRewrite = async () => {
    if (!extractedContent) return;
    setLoading(true);
    try {
      const response = await contentApi.rewrite(extractedContent, selectedStyle);
      setRewrittenContent(response.data.rewritten);
    } catch (error) {
      console.error('改写文案失败:', error);
      alert('改写文案失败');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTitles = async () => {
    const contentToUse = rewrittenContent || extractedContent;
    if (!contentToUse) return;
    setLoading(true);
    try {
      const response = await contentApi.generateTitles(contentToUse);
      setTitles(response.data.titles);
      setTopics(response.data.topics);
    } catch (error) {
      console.error('生成标题失败:', error);
      alert('生成标题失败');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('已复制到剪贴板！');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚗 汽车经销商口播软件</h1>
        <p className="subtitle">抖音文案解析与智能改写工具</p>
      </header>

      <main className="main">
        {/* 第一步：抖音链接输入 */}
        <section className="section">
          <h2>📌 第一步：解析抖音视频</h2>
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="请输入抖音视频链接..."
              value={douyinUrl}
              onChange={(e) => setDouyinUrl(e.target.value)}
            />
            <button
              className="button primary"
              onClick={handleExtract}
              disabled={loading || !douyinUrl}
            >
              {loading ? '解析中...' : '开始解析'}
            </button>
          </div>
        </section>

        {/* 第二步：显示提取的文案 */}
        {(extractedTitle || extractedContent) && (
          <section className="section">
            <h2>📄 第二步：查看原始文案</h2>
            <div className="card">
              <h3>标题：{extractedTitle}</h3>
              <div className="textarea-container">
                <textarea
                  className="textarea"
                  value={extractedContent}
                  onChange={(e) => setExtractedContent(e.target.value)}
                  placeholder="提取的文案将显示在这里..."
                />
              </div>
            </div>
          </section>
        )}

        {/* 第三步：文案改写 */}
        {extractedContent && (
          <section className="section">
            <h2>✍️ 第三步：智能改写文案</h2>
            <div className="style-selector">
              <label>选择改写风格：</label>
              {personasLoading ? (
                <span>加载中...</span>
              ) : (
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="select"
                >
                  {personas.map((persona) => (
                    <option key={persona.key} value={persona.key}>
                      {persona.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <button
              className="button secondary"
              onClick={handleRewrite}
              disabled={loading}
            >
              {loading ? '改写中...' : '开始改写'}
            </button>

            {rewrittenContent && (
              <div className="card">
                <div className="card-header">
                  <h3>改写后的文案</h3>
                  <button
                    className="button small"
                    onClick={() => copyToClipboard(rewrittenContent)}
                  >
                    复制文案
                  </button>
                </div>
                <div className="textarea-container">
                  <textarea
                    className="textarea"
                    value={rewrittenContent}
                    readOnly
                  />
                </div>
              </div>
            )}
          </section>
        )}

        {/* 第四步：生成标题和话题 */}
        {(rewrittenContent || extractedContent) && (
          <section className="section">
            <h2>🏷️ 第四步：生成标题与话题</h2>
            <button
              className="button secondary"
              onClick={handleGenerateTitles}
              disabled={loading}
            >
              {loading ? '生成中...' : '生成标题和话题'}
            </button>

            {(titles.length > 0 || topics.length > 0) && (
              <div className="results-grid">
                <div className="card">
                  <h3>📝 标题建议</h3>
                  <ul className="list">
                    {titles.map((title, index) => (
                      <li key={index} className="list-item">
                        <span>{title}</span>
                        <button
                          className="button tiny"
                          onClick={() => copyToClipboard(title)}
                        >
                          复制
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card">
                  <h3>🏷️ 话题推荐</h3>
                  <div className="topics">
                    {topics.map((topic, index) => (
                      <span key={index} className="topic-tag">
                        {topic}
                      </span>
                    ))}
                    <button
                      className="button small"
                      onClick={() => copyToClipboard(topics.join(' '))}
                    >
                      复制全部话题
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
