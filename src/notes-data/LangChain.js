const Links1 = "python-notes";
const Links2 = "langchain";
const Links3 = "python-ai";
const Links4 = "python-framework";

export const langChainData = {
  langChainNote: [
    {
      id: 1,
      section: "Introduction",
      title: "What is LangChain",
      note: [
        {
          text1: `<b>LangChain</b> is an open-source framework for building applications with large language models (LLMs).

It provides reusable components for prompts, model calls, chains, memory, retrieval, tools, agents, document loaders, vector stores, and response validation.

LangChain helps developers move from a single API call to complete AI applications.

<b>Typical use cases</b>
* Chatbots and virtual assistants
* Document question answering
* AI agents with tools
* Summarization and translation
* Knowledge-base search
* Workflow automation
* Structured data extraction`,
          code1: `pip install langchain langchain-openai`,
        },
      ],
    },
    {
      id: 2,
      section: "Introduction",
      title: "LangChain Architecture",
      note: [
        {
          text1: `<b>Main LangChain building blocks</b>

* <b>Models:</b> Interfaces for chat models and embeddings
* <b>Prompts:</b> Reusable instructions sent to a model
* <b>Chains:</b> Sequences of model calls or processing steps
* <b>Memory:</b> Conversation state across interactions
* <b>Retrieval:</b> Search relevant information before generating an answer
* <b>Tools:</b> External functions that an agent can invoke
* <b>Agents:</b> Decide which tools and steps to use
* <b>Vector stores:</b> Store document embeddings for semantic search

A modern LangChain application usually combines these components with application-specific data and business logic.`,
          code1: ``,
        },
      ],
    },
    {
      id: 23,
      section: "Introduction",
      title: "LangChain Learning Path",
      note: [
        {
          text1: `A practical learning sequence for building LangChain applications:

<b>1. Foundations</b>
Models, prompts, messages, output parsers, structured output, and LCEL.

<b>2. Application building</b>
Chains, Runnables, RunnableSequence, RunnableParallel, and conversation history.

<b>3. Data and RAG</b>
Document loaders, documents, text splitters, embeddings, vector stores, retrievers, and retrieval-augmented generation.

<b>4. Tools and agents</b>
Tools, tool calling, agents, and agentic workflows.

For AI/LLM application development, prioritize chat models, prompt templates, structured output, LCEL, embeddings, vector stores, retrievers, RAG, tools, and agents.`,
          code1: ``,
        },
      ],
    },
    {
      id: 3,
      section: "Setup",
      title: "Installation and API Setup",
      note: [
        {
          text1: `Create a virtual environment, install LangChain packages, and keep API keys in environment variables.

Never put API keys directly inside source code or commit them to Git.`,
          code1: `python -m venv venv
source venv/bin/activate
pip install langchain langchain-openai langchain-community python-dotenv

# .env
OPENAI_API_KEY=your_api_key_here`,
        },
      ],
    },
    {
      id: 24,
      section: "Setup",
      title: "Ollama Local Model Setup",
      note: [
        {
          text1: `Ollama can run a language model locally and connect to LangChain through the \`langchain-ollama\` integration.

Install Ollama, download a model such as Llama 3.2, and verify that the local Ollama service is running before connecting from Python. Install the LangChain integration in your virtual environment:

<b>Typical flow</b>
Python application → ChatPromptTemplate → ChatOllama → local model → StrOutputParser → answer`,
          code1: `pip install langchain langchain-ollama

from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_ollama import ChatOllama

prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in simple words."
)
model = ChatOllama(model="llama3.2")
parser = StrOutputParser()

chain = prompt | model | parser
result = chain.invoke({"topic": "Vector Database"})
print(result)`,
        },
      ],
    },
    {
      id: 4,
      section: "Models",
      title: "Chat Models",
      note: [
        {
          text1: `A chat model receives a sequence of messages and returns an AI response.

LangChain supports provider-specific chat models through provider packages. Messages include system, human, and AI roles.`,
          code1: `from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

model = ChatOpenAI(model="gpt-4o-mini", temperature=0)
response = model.invoke("Explain LangChain in one paragraph")

print(response.content)`,
        },
      ],
    },
    {
      id: 25,
      section: "Models",
      title: "LangChain Messages",
      note: [
        {
          text1: `Messages are structured inputs and outputs used to communicate with chat models. They carry a role and content, allowing the model to distinguish instructions, user questions, previous responses, and tool results.

* <b>SystemMessage:</b> Sets the model's behavior, persona, or instructions.
* <b>HumanMessage:</b> Represents input from the user.
* <b>AIMessage:</b> Represents a response generated by the model.
* <b>ToolMessage:</b> Contains the result returned by a tool.
* <b>ChatMessage:</b> Allows a role to be specified manually.

Passing earlier human and AI messages along with a new question gives the model the conversation context. System messages are useful for setting instructions such as answering in simple English or acting as a Python teacher.`,
          code1: `from langchain_core.messages import AIMessage, HumanMessage, SystemMessage

messages = [
    SystemMessage(content="You are an expert Python teacher."),
    HumanMessage(content="What is Python?"),
    AIMessage(content="Python is a high-level programming language."),
    HumanMessage(content="What are its advantages?"),
]

response = model.invoke(messages)
print(response.content)`,
        },
      ],
    },
    {
      id: 5,
      section: "Models",
      title: "Streaming Responses",
      note: [
        {
          text1: `Streaming sends response pieces as they are generated. It improves perceived latency for chat applications.`,
          code1: `for chunk in model.stream("Write a short Python tutorial"):
    print(chunk.content, end="", flush=True)`,
        },
      ],
    },
    {
      id: 6,
      section: "Prompts",
      title: "Prompt Templates",
      note: [
        {
          text1: `A prompt template defines reusable instructions and variables.

Templates make prompts easier to reuse, test, and maintain.`,
          code1: `from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert Python tutor."),
    ("human", "Explain {topic} at a {level} level.")
])

messages = prompt.invoke({
    "topic": "list comprehension",
    "level": "beginner"
})

response = model.invoke(messages)
print(response.content)`,
        },
      ],
    },
    {
      id: 26,
      section: "Prompts",
      title: "Prompt Template Types",
      note: [
        {
          text1: `Choose a prompt template based on the model interface:

* <b>PromptTemplate:</b> Builds a text prompt with variables, commonly for text-completion models.
* <b>ChatPromptTemplate:</b> Builds a sequence of role-tagged messages for chat models.
* <b>MessagesPlaceholder:</b> Inserts a list of messages, such as conversation history, into a chat prompt.

Using templates avoids hardcoding prompts and makes them reusable and easier to maintain.`,
          code1: `from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    MessagesPlaceholder("history"),
    ("human", "{question}"),
])`,
        },
      ],
    },
    {
      id: 7,
      section: "Prompts",
      title: "Few-Shot Prompting",
      note: [
        {
          text1: `Few-shot prompting provides examples to guide the model's output format and behavior.`,
          code1: `from langchain_core.prompts import FewShotChatMessagePromptTemplate, ChatPromptTemplate

examples = [
    {"input": "happy", "output": "sad"},
    {"input": "fast", "output": "slow"},
]

example_prompt = ChatPromptTemplate.from_messages([
    ("human", "{input}"),
    ("ai", "{output}")
])

few_shot_prompt = FewShotChatMessagePromptTemplate(
    example_prompt=example_prompt,
    examples=examples,
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "Return the opposite meaning."),
    few_shot_prompt,
    ("human", "{text}")
])`,
        },
      ],
    },
    {
      id: 27,
      section: "Output",
      title: "Output Parsers",
      note: [
        {
          text1: `Language models generate text, while application code often needs a predictable result such as a string, JSON object, list, or validated data model. Output parsers help convert model responses into those usable forms.

Some parsers also provide formatting instructions that can be included in a prompt. Parsing can fail if a response does not match the expected format, so validate structured data before using it.

* <b>StrOutputParser:</b> Extracts plain text from a model response.
* <b>JSON-oriented parsers:</b> Parse JSON-shaped responses.
* <b>CommaSeparatedListOutputParser:</b> Converts a comma-separated response into a list.
* <b>PydanticOutputParser:</b> Validates and converts a response against a Pydantic schema.

For strongly typed results, LangChain's structured-output support is another option.`,
          code1: `from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama

prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in one simple sentence."
)
model = ChatOllama(model="llama3.2", temperature=0)
chain = prompt | model | StrOutputParser()

result = chain.invoke({"topic": "RAG"})
print(result)`,
        },
      ],
    },
    {
      id: 8,
      section: "Chains",
      title: "Basic Chain with LCEL",
      note: [
        {
          text1: `LangChain Expression Language (LCEL) uses pipe operators to compose reusable runnable components.

The basic pipeline is:

<b>prompt -> model -> output parser</b>`,
          code1: `from langchain_core.output_parsers import StrOutputParser

chain = prompt | model | StrOutputParser()

answer = chain.invoke({
    "topic": "decorators",
    "level": "beginner"
})

print(answer)`,
        },
      ],
    },
    {
      id: 28,
      section: "Chains",
      title: "Runnable Execution Methods",
      note: [
        {
          text1: `A Runnable takes an input, performs processing, and produces an output. Prompts, models, output parsers, retrievers, and custom functions can participate in Runnable pipelines.

* <b>invoke(input):</b> Processes one input and returns one output.
* <b>stream(input):</b> Produces output incrementally.
* <b>batch(inputs):</b> Processes multiple inputs together.
* <b>ainvoke, astream, abatch:</b> Asynchronous counterparts for async applications.

Because these components share a common interface, they can be connected with the LCEL pipe operator. The output of each component becomes the input to the next.`,
          code1: `answer = chain.invoke({"topic": "RAG", "level": "beginner"})

for chunk in chain.stream({"topic": "RAG", "level": "beginner"}):
    print(chunk, end="", flush=True)

answers = chain.batch([
    {"topic": "RAG", "level": "beginner"},
    {"topic": "embeddings", "level": "beginner"},
])`,
        },
      ],
    },
    {
      id: 9,
      section: "Chains",
      title: "RunnableParallel",
      note: [
        {
          text1: `RunnableParallel executes independent tasks together and combines their results.`,
          code1: `from langchain_core.runnables import RunnableParallel

summary_prompt = ChatPromptTemplate.from_template(
    "Summarize this text:\\n{text}"
)

keyword_prompt = ChatPromptTemplate.from_template(
    "Extract 5 keywords from this text:\\n{text}"
)

parallel = RunnableParallel(
    summary=summary_prompt | model | StrOutputParser(),
    keywords=keyword_prompt | model | StrOutputParser(),
)

result = parallel.invoke({"text": "LangChain builds AI applications."})`,
        },
      ],
    },
    {
      id: 10,
      section: "Output",
      title: "Structured Output",
      note: [
        {
          text1: `Structured output converts model responses into typed Python objects. Pydantic is commonly used to define the expected schema.`,
          code1: `from pydantic import BaseModel, Field

class Person(BaseModel):
    name: str = Field(description="The person's name")
    age: int = Field(description="The person's age")

structured_model = model.with_structured_output(Person)

person = structured_model.invoke(
    "Create a profile for Alice, who is 28 years old."
)

print(person.name, person.age)`,
        },
      ],
    },
    {
      id: 11,
      section: "Document Processing",
      title: "Document Loaders",
      note: [
        {
          text1: `Document loaders read content from files and external systems as LangChain Document objects.

Examples include text files, PDFs, web pages, CSV files, databases, and APIs.`,
          code1: `from langchain_community.document_loaders import TextLoader

loader = TextLoader("notes.txt", encoding="utf-8")
documents = loader.load()

print(documents[0].page_content)`,
        },
      ],
    },
    {
      id: 12,
      section: "Document Processing",
      title: "Text Splitters",
      note: [
        {
          text1: `Large documents should be split into smaller overlapping chunks before embedding.

Chunk size and overlap affect retrieval quality, context usage, and cost.`,
          code1: `from langchain_text_splitters import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50,
)

chunks = splitter.split_text("A long document body...")
print(len(chunks))`,
        },
      ],
    },
    {
      id: 13,
      section: "Retrieval",
      title: "Embeddings",
      note: [
        {
          text1: `Embeddings convert text into numerical vectors that capture semantic meaning.

Similar documents usually have closer vector representations.`,
          code1: `from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

vectors = embeddings.embed_documents([
    "LangChain creates AI applications",
    "Python is a programming language",
])`,
        },
      ],
    },
    {
      id: 14,
      section: "Retrieval",
      title: "Vector Stores",
      note: [
        {
          text1: `A vector store indexes embedded documents and supports similarity search.

It enables retrieval of relevant information based on meaning rather than exact keywords.`,
          code1: `from langchain_core.documents import Document
from langchain_openai import OpenAIEmbeddings
from langchain_community.vectorstores import FAISS

documents = [
    Document(page_content="LangChain supports RAG applications."),
    Document(page_content="FAISS supports vector similarity search."),
]

vector_store = FAISS.from_documents(documents, OpenAIEmbeddings())
results = vector_store.similarity_search("vector database", k=2)`,
        },
      ],
    },
    {
      id: 15,
      section: "Retrieval",
      title: "Retrievers",
      note: [
        {
          text1: `A retriever returns relevant documents for a query.

Retrievers add flexibility by separating search implementation from the rest of a chain.`,
          code1: `retriever = vector_store.as_retriever(
    search_type="similarity",
    search_kwargs={"k": 3},
)

documents = retriever.invoke("How does LangChain retrieve context?")

for document in documents:
    print(document.page_content)`,
        },
      ],
    },
    {
      id: 16,
      section: "RAG",
      title: "Retrieval Augmented Generation",
      note: [
        {
          text1: `<b>RAG</b> combines information retrieval with text generation.

The application retrieves relevant documents, adds them to a prompt, and asks the model to generate an answer grounded in that context.

<b>RAG flow</b>
1. Load documents
2. Split documents into chunks
3. Generate embeddings
4. Store vectors
5. Retrieve relevant chunks
6. Add context to a prompt
7. Generate the final answer`,
          code1: `rag_prompt = ChatPromptTemplate.from_template(
    "Answer using the context below. If unknown, say you do not know.\\n"
    "Context:\\n{context}\\n"
    "Question: {question}"
)

def format_documents(documents):
    return "\\n\\n".join(document.page_content for document in documents)

rag_chain = (
    {
        "context": retriever | format_documents,
        "question": lambda value: value,
    }
    | rag_prompt
    | model
    | StrOutputParser()
)

answer = rag_chain.invoke("What is LangChain used for?")
print(answer)`,
        },
      ],
    },
    {
      id: 17,
      section: "Memory",
      title: "Conversation History",
      note: [
        {
          text1: `Memory preserves context across conversation turns.

For modern applications, conversation history can be stored explicitly and passed with each message.`,
          code1: `from langchain_core.messages import HumanMessage, AIMessage

history = [
    HumanMessage(content="My name is Ravi"),
]

response = model.invoke([
    *history,
    HumanMessage(content="What is my name?")
])

history.append(AIMessage(content=response.content))
print(response.content)`,
        },
      ],
    },
    {
      id: 18,
      section: "Tools",
      title: "Custom Tools",
      note: [
        {
          text1: `Tools allow a model or agent to call Python functions.

Clear names, descriptions, and schemas help the model understand when and how to use each tool.`,
          code1: `from langchain_core.tools import tool

@tool
def get_weather(city: str) -> str:
    """Get the current weather for a city."""
    return f"It is sunny in {city}"

print(get_weather.invoke({"city": "Hyderabad"}))`,
        },
      ],
    },
    {
      id: 19,
      section: "Agents",
      title: "Agent Basics",
      note: [
        {
          text1: `An agent reasons over a task and decides whether to call tools or return a final response.

Agents are useful for dynamic workflows, but deterministic chains are often safer and cheaper when the steps are known in advance.`,
          code1: `from langchain.agents import create_tool_calling_agent, AgentExecutor

agent_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant."),
    ("human", "{input}"),
    ("placeholder", "{agent_scratchpad}"),
])

agent = create_tool_calling_agent(model, [get_weather], agent_prompt)
executor = AgentExecutor(agent=agent, tools=[get_weather], verbose=True)

result = executor.invoke({"input": "What is the weather in Hyderabad?"})
print(result["output"])`,
        },
      ],
    },
    {
      id: 29,
      section: "Agents",
      title: "Agent Reasoning and Runtime",
      note: [
        {
          text1: `An agent uses a model to decide the next step rather than following only a fixed sequence. It may choose a tool, observe the tool result, and continue until it can return a final answer.

<b>Typical agent loop</b>
Reason → Act → Observe → Repeat

Chains are useful when the steps are known in advance; agents are useful when the next action depends on the current state or user request. Modern LangChain agent execution can use LangGraph runtimes for state persistence and more complex control flow. Middleware or hooks can customize behavior, for example by adding human approval steps.

Use narrowly scoped tools and permissions, and prefer a deterministic chain when it can reliably complete the task.`,
          code1: `from langchain.agents import create_agent

agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="You are a helpful assistant.",
)

response = agent.invoke({
    "messages": [
        {"role": "user", "content": "What is 25 * 40?"}
    ]
})`,
        },
      ],
    },
    {
      id: 20,
      section: "Callbacks",
      title: "Callbacks and Tracing",
      note: [
        {
          text1: `Callbacks observe events such as model starts, model finishes, chain steps, and tool calls.

They are useful for logging, debugging, latency measurement, metrics, and UI updates.`,
          code1: `from langchain_core.callbacks import BaseCallbackHandler

class PrintCallback(BaseCallbackHandler):
    def on_llm_end(self, response, **kwargs):
        print("Model call completed")

answer = model.invoke(
    "Explain LangChain",
    config={"callbacks": [PrintCallback()]},
)`,
        },
      ],
    },
    {
      id: 21,
      section: "Production",
      title: "FastAPI LangChain API",
      note: [
        {
          text1: `LangChain applications can be exposed through a web API such as FastAPI.`,
          code1: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Question(BaseModel):
    text: str

@app.post("/ask")
def ask(question: Question):
    return {"answer": chain.invoke({
        "topic": question.text,
        "level": "beginner"
    })}`,
        },
      ],
    },
    {
      id: 22,
      section: "Production",
      title: "Best Practices",
      note: [
        {
          text1: `<b>LangChain production checklist</b>

* Use environment variables for secrets
* Validate and sanitize user input
* Use timeouts and retry limits
* Add fallback models where appropriate
* Log requests, latency, token usage, and errors
* Keep prompts and schemas in version control
* Add evaluation datasets and regression tests
* Use least-privilege tool permissions
* Avoid unrestricted database or shell tools
* Stream responses for interactive applications
* Cache repeated embeddings and model requests
* Monitor cost and enforce usage limits`,
          code1: ``,
        },
      ],
    },










            {
            id: 1,
            section:`other LangChain notes`,
            title: "LangChain Fundamentals",
            note: [
                {
                    text1: `<b>LangChain Fundamentals</b>

                Since you're learning LLM fundamentals + prompting first, LangChain is the next layer that helps you build real LLM applications.
                Think of it like this:
                LLM → LangChain → AI Application

                For example:
                User
                ↓
                Prompt
                ↓
                LangChain
                ↓
                LLM (OpenAI / Llama / Gemini / Claude)
                ↓
                Response`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "What is LangChain?",
            note: [
                {
                    text1: `LangChain is a Python framework for building applications powered by LLMs.                
                <b>An LLM by itself can answer questions</b>:
                response = llm.invoke("What is Python?")

                <b>But real applications usually need more</b>:
                Prompt templates
                Conversation memory
                Calling APIs
                Reading documents
                Searching databases
                Using tools
                RAG
                Structured outputs
                Agents
                Multiple LLM calls

                LangChain provides components to connect these things together.
                
                2. Core LangChain concepts

I recommend learning these in this order:

Level 1 — Foundation
Models
Prompts
Messages
Output Parsers / Structured Output
LCEL — LangChain Expression Language

Example:

Prompt → LLM → Output
<b>Level 2 — Building applications</b>
Chains
Runnable
RunnableSequence
RunnableParallel
Conversation / Message History

Example:

User Question
      ↓
Prompt Template
      ↓
LLM
      ↓
Parser
      ↓
Final Answer
Level 3 — Data + RAG
Document Loaders
Document
Text Splitters
Embeddings
Vector Stores
Retrievers
RAG

This is extremely important for AI developer jobs.

Example:

PDF
 ↓
Document Loader
 ↓
Text Splitter
 ↓
Embeddings
 ↓
Vector Database
 ↓
Retriever
 ↓
LLM
 ↓
Answer
Level 4 — Tools and Agents
Tools
Tool Calling
Agents
Agentic workflows

Example:

User
 ↓
Agent
 ├── Calculator
 ├── Web Search
 ├── Database
 └── API
       ↓
      LLM
       ↓
    Response
<b>3. The most important LangChain concepts</b>

If you're preparing for an AI/LLM developer role, concentrate especially on:

Topic	Importance
LLM / Chat Models	⭐⭐⭐⭐⭐
Prompt Templates	⭐⭐⭐⭐⭐
Messages	⭐⭐⭐⭐
Structured Output	⭐⭐⭐⭐⭐
Runnables / LCEL	⭐⭐⭐⭐⭐
Chains	⭐⭐⭐⭐⭐
Document Loaders	⭐⭐⭐⭐
Text Splitters	⭐⭐⭐⭐
Embeddings	⭐⭐⭐⭐⭐
Vector Stores	⭐⭐⭐⭐⭐
Retrievers	⭐⭐⭐⭐⭐
RAG	⭐⭐⭐⭐⭐
Tools	⭐⭐⭐⭐⭐
Agents	⭐⭐⭐⭐⭐
Memory / Message History	⭐⭐⭐⭐


`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "LangChain",
            title: "LangChain",
            note: [
                {
                    text1: `LangChain is a popular open-source framework designed to simplify the creation of applications using large language models (LLMs). It provides a standard interface for connecting LLMs to external data sources, APIs, memory systems, and computational tools.`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "LangChain Messages",
            note: [
                {
                    text1: `A message tells the LLM who is speaking and what they are saying.
                    <b>Instead of simply sending</b>:
                    In LangChain, Messages are the standardized data structures used to represent inputs and outputs in chat-based language models. Instead of passing plain strings back and forth, LangChain uses message objects to encapsulate the role of the speaker and the content of the message, mirroring how chat APIs (like OpenAI or Anthropic) structure conversations.

                    Messages are structured inputs and outputs used to communicate with chat models. They represent different roles such as system, human, AI, and tool. <b>SystemMessage</b> provides instructions, <b>HumanMessage</b> represents user input, <b>AIMessage</b> represents the model response, and <b>ToolMessage</b> represents tool execution results.

"Explain Python"
<b>LangChain can send structured messages</b>:
System → You are a Python teacher.
Human  → Explain Python.
AI     → Python is a programming language...

<b>SystemMessage</b>	Sets the behavior, persona, or instructions for the AI.	
<b>HumanMessage</b>	Represents input or a question coming from the user.
<b>AIMessage</b>	Represents the response generated by the AI model.
<b>ToolMessage</b>	Contains the result or output of a tool/function executed by an agent.	
<b>ChatMessage</b>	A flexible message type where the role can be specified manually.`,
                    code1: `// --------You can instantiate these message classes directly and pass them into a chat model using the .invoke() method. 
                    from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI

// # Initialize the chat model
model = ChatOpenAI(model="gpt-4o-mini")

// # Construct a list of messages representing a conversation history
messages = [
    SystemMessage(
        content="You are a sarcastic IT support technician."
    ),
    HumanMessage(content="My computer won't turn on."),
    AIMessage(
        content="Have you tried plugging it into an electrical outlet? Just a wild guess."
    ),
    HumanMessage(content="Haha, very funny. Now seriously, the light is completely dead."),
]

# Send the message history to the model
response = model.invoke(messages)

print(type(response))  # Output: <class 'langchain_core.messages.ai.AIMessage'>
print(response.content)

// ----------- 2. SystemMessage
// A SystemMessage tells the model how it should behave.
// Example:

from langchain_core.messages import SystemMessage
message = SystemMessage(
    content="You are an expert Python teacher."
)

// Think of it as:

// System:
// You are an expert Python teacher.
// Then the model should respond as a Python teacher.
// Another example
SystemMessage(
    content="Answer every question in simple English."
)

// This is similar to the system instructions concept you learned in LLM fundamentals.

// -----------  3. HumanMessage
// This represents the user's question or request.
from langchain_core.messages import HumanMessage

message = HumanMessage(
    content="What is list comprehension?"
)

Conceptually:
Human:
What is list comprehension?

// -----------  4. AIMessage
// This represents the response generated by the model.
// You normally don't manually create this when calling the model.
// For example:
response = model.invoke(messages)
// The response might be:
AIMessage(
    content="List comprehension is a concise way..."
)

// You can access the actual text with:
print(response.content)

// -----------  5. Putting them together -------------
// This is where messages become useful.
from langchain_core.messages import (
    SystemMessage,
    HumanMessage
)

messages = [
    SystemMessage(
        content="You are an expert Python teacher."
    ),
    HumanMessage(
        content="Explain list comprehension."
    )
]

response = model.invoke(messages)
print(response.content)

// The flow is:
SystemMessage
      ↓
"You are an expert Python teacher"
      ↓
HumanMessage
      ↓
"Explain list comprehension"
      ↓
     Model
      ↓
  AIMessage
      ↓
response.content


// -----------  6. Why not just use strings? ---------
// You might wonder:
model.invoke("Explain Python")

// Why do we need messages?
// Because real applications need different roles.
// For example:

// System:
// You are a Java expert.

Human:
What is a Spring Boot Bean?

AI:
A Bean is an object managed by Spring...

Human:
Give me an example.

AI:
Here is an example...

// The model can distinguish:---------
// instructions
// user questions
// previous AI responses
// This is essential for chat applications.

// -----------  7. Conversation example
// Imagine a chatbot.
// First request:

messages = [
    SystemMessage(
        content="You are a Python teacher."
    ),
    HumanMessage(
        content="What is Python?"
    )
]

response = model.invoke(messages)

// Suppose the AI responds:--
// Python is a high-level programming language...
// Now the user asks:--
// What are its advantages?
// We can maintain the conversation:

messages = [
    SystemMessage(
        content="You are a Python teacher."
    ),

    HumanMessage(
        content="What is Python?"
    ),

    AIMessage(
        content="Python is a high-level programming language..."
    ),

    HumanMessage(
        content="What are its advantages?"
    )
]

// Then:
response = model.invoke(messages)
// The model has the conversation context.
`
                }
            ]
        },
        {
            id: 1,
            title: "LangChain Prompt Templates",
            note: [
                {
                    text1: `Prompt Templates in LangChain are standardized, reusable blueprints for creating prompts. Instead of hardcoding static strings into your LLM calls, templates allow you to use placeholders ({variable}) that are dynamically populated with runtime data. This ensures formatting consistency, cleaner code, and modular application design.  
                    
                    <b>1. Main Types of Prompt Templates</b>
LangChain provides different classes depending on the architecture of the model you are targeting:
<b>PromptTemplate</b>: Used for basic text completion/string-based models. It takes a single text block with variables.
<b>ChatPromptTemplate</b>: Used for modern chat-based models (like GPT-4o, Claude, or Gemini). It structures prompts as a sequence of role-tagged messages (system, human, ai).  
<b>MessagesPlaceholder</b>: Used within chat templates to dynamically inject a whole list of chat history or external messages.  `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Output Parsers",
            note: [
                {
                    text1: `In LangChain, an <b>Output Parser</b> is a specialized helper class designed to take the raw text string returned by a Large Language Model (LLM) and transform it into a structured, type-safe data format (such as JSON, Pydantic objects, or lists) that your application code can actually use.
                    
                    Because LLMs fundamentally only know how to generate strings of text, output parsers bridge the gap between unstructured AI responses and rigid backend logic (like APIs, databases, or UI components).
                    <b> How LangChain Output Parsers Work </b>
                    
                    A typical output parser in LangChain performs two main jobs:
    <b>Instructions (get_format_instructions())</b>: The parser provides prompt instructions that tell the LLM how it needs to format its output (e.g., "Return a JSON object with keys 'name' and 'age'"). LangChain automatically injects these into your prompt template.

    <b>Parsing (parse())</b>: Once the LLM responds, the parser takes that raw string, strips out any unwanted markdown (like json), validates the structure, and converts it into a Python/JS object.
    
    <b>Common LangChain Output Parsers</b>
    <b>StrOutputParser</b>: The simplest parser. It strips away LangChain's wrapper message objects (AIMessage) and just returns the raw string content.
    <b>JsonOutputParser / JsonOutputKeyToolsParser</b>: Parses the LLM's response into a Python dictionary or JSON object.
    <b>CommaSeparatedListOutputParser</b>: Takes a comma-separated string from an LLM and converts it directly into a list/array.
    <b>PydanticOutputParser</b>: Highly popular for backend development. You define a data schema using a Pydantic model, and the parser ensures the LLM's output strictly matches that schema (including data types like integers, strings, or booleans). If the LLM fails, it throws a validation error.
    <b>OutputFixingParser</b>: A clever wrapper that catches parsing errors and makes a second LLM call to automatically fix the malformed JSON or schema mistake.
    
    <b>Why Use LangChain Output Parsers?</b>
    <b>Reliability</b>: They reduce the likelihood of downstream application crashes caused by unexpected text formatting from the AI.
    <b>Developer Ergonomics</b>: Instead of writing complex Regular Expressions (regex) or manual JSON.parse blocks with try-catch handlers, LangChain standardizes error-handling and formatting instructions.
    
    The flow is:
<span style="color:#ac4561"> User Input
    ↓
Prompt Template
    ↓
LLM
    ↓
Output Parser
    ↓
Structured Output
</span>
<b>Why do we need an Output Parser?</b>
An LLM normally returns text.
For example:
LLM Response:
The user's name is Anand and his age is 36.

But your application may need structured data:
{
  "name": "Anand",
  "age": 36
}

An <b>Output Parser</b> helps convert the model's response into a format your application can work with.
In <b>LangChain</b>
There are different approaches, including:
-> <b>StrOutputParser</b> → returns plain text
-> Structured output → returns data matching a defined schema
-> JSON-oriented parsing → useful when you need JSON data

For example:

<span style="color:#ac4561"> Prompt
   ↓
LLM
   ↓
StrOutputParser
   ↓
"Hello Anand!"
</span>
Or:
<span style="color:#ac4561"> Prompt
   ↓
LLM
   ↓
Structured Output
   ↓
{
   name: "Anand",
   age: 36
}</span>
`,
                    code1: `// --------------- Ex : 1  Prompt → LLM → Output Parser -----------
                    from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_ollama import ChatOllama

# 1. Create the LLM
llm = ChatOllama(
    model="llama3.2",
    temperature=0
)

# 2. Create prompt template
prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in one simple sentence."
)

# 3. Create output parser
parser = StrOutputParser()

# 4. Create the chain
chain = prompt | llm | parser

# 5. Invoke the chain
result = chain.invoke({
    "topic": "RAG"
})

print(result)

`
                }
            ]
        },
        {
            id: 1,
            title: "Runnables & LCEL",
            note: [
                {
                    text1: `<b>LCEL (LangChain Expression Language)</b> is a declarative way to build complex, production-grade LLM applications by "piping" smaller components together.  
                    <b>1. What is a Runnable?</b>
A Runnable is a standardized interface implemented by almost every component in LangChain (prompts, LLMs, output parsers, retrievers, and custom functions).

<b>Takes an input → does some processing → produces an output</b>

Because they all share the exact same protocol, they can seamlessly talk to one another. Every Runnable exposes a standard set of execution methods:  
<b>.invoke(input)</b>: Processes a single input and returns a single output.  
<b>.stream(input)</b>: Streams output back chunk-by-chunk (great for responsive UI UX).
<b>.batch(inputs)</b>: Processes a list of inputs concurrently to optimize performance.
Async equivalents (ainvoke, astream, abatch) for high-concurrency backend environments.

<b>The | Pipe Operator</b>
LangChain lets us connect Runnables using:
|
For example:
chain = prompt | model | parser
Think of it as:
<span style="color:#ac4561"> prompt
   ↓
model
   ↓
parser
</span>
The output of one component automatically becomes the input of the next.`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "LangChain Agents",
            note: [
                {
                    text1: `<b>LangChain Agents</b> are AI systems powered by Large Language Models (LLMs) that use the model as a reasoning engine to determine an application's control flow. Instead of following a rigid, hardcoded sequence of steps, an agent dynamically plans, reasons, and loops through actions (such as calling external tools or APIs) until a user's goal is met.
                    
                    <b>Core Concepts</b>
                    <b>The LLM as the Brain</b>: The model processes the user input, evaluates the current state, and decides what action to take next.  
                    <b>Tools</b>: Functions, APIs, or computational modules (e.g., a calculator, a SQL database query tool, a web search API, or a file system utility) that extend the LLM's capabilities beyond its training data.  
                    <b>The Agent Loop</b>: The core mechanism where the agent executes a continuous cycle: <b>Reason -> Act -> Observe -> Repeat</b> until the task is complete.  

                    <b>Modern Architecture (langchain & langgraph)</b>
                    In the modern LangChain ecosystem, agents are built on top of robust execution runtimes (frequently leveraging <b>LangGraph</b>) to handle state persistence, multi-step planning, and complex control flows seamlessly:  

                    1) <b>Pre-built Patterns (create_agent)</b>: LangChain provides streamlined interfaces like create_agent to spin up standard ReAct (Reason + Act) agents with minimal boilerplate code.

                    2) <b>Middleware & Customization</b>: You can easily inject middleware or hooks to alter agent behavior—such as adding human-in-the-loop approval steps, managing conversation memory, or filtering sensitive data.

                    3) <b>Ecosystem Integration</b>: LangChain offers over 1,000 modular integrations for chat models, vector stores, and custom tools, ensuring you aren't locked into a single model provider.

                    <b>Chain = follows a fixed sequence</b>
                    to
                    <b>Agent = decides what action/tool to use</b>

                    <b>What is an AI Agent?</b>
An AI Agent is an LLM that can decide what action to take to accomplish a goal.
A normal LLM does:<span style="color:#ac4561">User → LLM → Answer</span>
An Agent does:<span style="color:#ac4561">User
  ↓
LLM (Reason/Decide)
  ↓
Choose a Tool
  ↓
Execute Tool
  ↓
Observe Result
  ↓
LLM
  ↓
Final Answer</span>

<b>Simple example</b>
You ask:
"What is 25 × 40?"

An agent might decide:
<span style="color:#ac4561">User question
     ↓
Agent
     ↓
"I need a calculator"
     ↓
Calculator Tool
     ↓
1000
     ↓
Agent
     ↓
"25 × 40 = 1000"
</span>
The important part is that the agent decides which tool to use.
                    `,
                    code1: `//agent syntax is roughly:

from langchain.agents import create_agent

// Then:
agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="You are a helpful assistant."
)

// And invoke it:
response = agent.invoke({
    "messages": [
        {"role": "user", "content": "What is 25 * 40?"}
    ]
})
    
// ---------------
// Complete basic structure
from langchain.agents import create_agent
from langchain_ollama import ChatOllama

model = ChatOllama(
    model="llama3.2"
)

def calculator(a: int, b: int) -> int:
    return a * b

tools = [calculator]

agent = create_agent(
    model=model,
    tools=tools,
    system_prompt="You are a helpful assistant."
)

response = agent.invoke({
    "messages": [
        {"role": "user", "content": "Calculate 25 * 40"}
    ]
})

print(response["messages"][-1].content)`
                }
            ]
        },
  ],
};

export default langChainData;
