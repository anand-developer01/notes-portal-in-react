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
  ],
};

export default langChainData;
