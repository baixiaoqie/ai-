from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import httpx
import os
from dotenv import load_dotenv

# 加载环境变量
load_dotenv()

app = FastAPI(title="汽车经销商口播软件 - 后端 API", version="1.0.0")

# 配置 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 请求模型
class DouyinLinkRequest(BaseModel):
    url: str

class RewriteRequest(BaseModel):
    content: str
    style: str = "professional"

class TitleGenerateRequest(BaseModel):
    content: str

# 人设模板
PERSONA_TEMPLATES = {
    "professional": "专业汽车讲解员",
    "humorous": "幽默风趣的汽车博主",
    "friendly": "亲切的汽车导购",
    "technical": "技术流汽车评测",
    "concise": "简洁明了的短文案"
}

@app.get("/")
async def root():
    return {"message": "汽车经销商口播软件 API 服务正常运行", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/douyin/extract")
async def extract_douyin_content(request: DouyinLinkRequest):
    """
    从抖音链接提取文案
    注意：这是一个模拟实现，实际需要接入抖音开放平台或使用第三方解析服务
    """
    # 模拟提取（实际项目中需要实现真实的解析逻辑）
    mock_content = {
        "title": "新款SUV震撼来袭！",
        "content": "大家好，今天给大家介绍一款全新的SUV车型。这款车采用了最新的设计语言，外观时尚动感。内饰方面，配备了大尺寸中控屏和智能驾驶辅助系统。动力上，搭载了2.0T发动机，匹配8AT变速箱，百公里加速仅需7秒。感兴趣的朋友欢迎到店试驾！",
        "success": True
    }
    return mock_content

@app.post("/api/content/rewrite")
async def rewrite_content(request: RewriteRequest):
    """
    文案改写功能
    """
    try:
        persona = PERSONA_TEMPLATES.get(request.style, "专业汽车讲解员")
        rewritten_content = await _generate_rewritten_content(request.content, persona)
        
        return {
            "original": request.content,
            "rewritten": rewritten_content,
            "style": request.style,
            "persona": persona
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/title/generate")
async def generate_titles(request: TitleGenerateRequest):
    """
    生成标题和话题
    """
    try:
        titles = await _generate_titles(request.content)
        topics = await _generate_topics(request.content)
        
        return {
            "titles": titles,
            "topics": topics
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/personas")
async def get_personas():
    """获取所有可用的人设模板"""
    return {"personas": PERSONA_TEMPLATES}

async def _generate_rewritten_content(content: str, persona: str) -> str:
    """
    改写文案 - 目前是模拟实现
    实际项目中可以接入 OpenAI、Claude 或其他开源模型
    """
    # 简单的模拟改写
    rewritten = f"【{persona}为您解说】\n\n" + content.replace("大家好", "各位车友大家好")
    return rewritten

async def _generate_titles(content: str) -> List[str]:
    """生成标题 - 模拟实现"""
    return [
        "这款新车你绝对不能错过！",
        "深度解析最新车型",
        "老司机带你看新车",
        "性价比超高的选择",
        "买车必看：全方位评测"
    ]

async def _generate_topics(content: str) -> List[str]:
    """生成话题 - 模拟实现"""
    return [
        "#新车上市",
        "#汽车评测",
        "#买车攻略",
        "#SUV推荐",
        "#汽车知识"
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
