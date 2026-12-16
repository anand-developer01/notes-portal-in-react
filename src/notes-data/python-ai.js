const Links1 = 'python-notes'
const Links2 = 'python-ai'
const Links3 = 'python-framework'
const Links4 = 'python-projects'

const isHighlighted = 'python-ai'

const pythonData = {
    pythonNote: [
        {
            id: 1,
            section: 'Introduction to Python AI',
            title: "AI modules",
            note: [
                {
                    text1: `
<b>NumPy</b>	Numerical computations =>  matrix operations (backbone for ML)
<b>Pandas</b>	Data analysis and manipulation
<b>Matplotlib</b> / Seaborn	Data visualization
<b>Scikit-learn</b>	Machine learning (classification =>  regression =>  clustering)
<b>TensorFlow</b> / PyTorch	Deep learning (neural networks =>  training models)
<b>OpenCV</b>	Computer vision (image and video processing)
<b>NLTK</b> / spaCy	Natural Language Processing (text analysis =>  tokenization)
transformers (by Hugging Face)	Pre-trained AI models like BERT =>  GPT

Start that 30-day Python problem-solving plan?

Start building real projects:
    Flask API
    Small AI using scikit-learn or transformers
    Web scraper with requests + BeautifulSoup



    Vector Databases
⬜ Retrieval
⬜ Transformers
⬜ Attention
⬜ PyTorch
⬜ Neural Networks
⬜ Fine-tuning
⬜ LoRA / QLoRA
⬜ LLM Agents
⬜ LLM Evaluation
⬜ Inference & Quantization

   <table>
        <thead>
            <tr>
                <th>Days</th>
                <th>Topics</th>
                <th>Expected Outcome</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>1–2</td>
                <td>Python essentials for AI</td>
                <td>Python programming</td>
            </tr>

            <tr>
                <td>3–4</td>
                <td>LLM, Generative AI, Transformers, Tokens, Embeddings</td>
                <td>Understand LLMs</td>
            </tr>

            <tr>
                <td>5</td>
                <td>Prompt Engineering, OpenAI API, Ollama</td>
                <td>Build LLM applications</td>
            </tr>

            <tr>
                <td>6–8</td>
                <td>LangChain, Models, Prompts, Chains, Output Parsers</td>
                <td>Build LLM applications</td>
            </tr>

            <tr>
                <td>9–10</td>
                <td>Vector DB, Embeddings, RAG</td>
                <td>Build PDF chatbot</td>
            </tr>

            <tr>
                <td>11–14</td>
                <td>AI Agents, Tool Calling, Agent Memory, LangGraph</td>
                <td>Build AI agents</td>
            </tr>

            <tr>
                <td>15–16</td>
                <td>MCP, Multi-Agent Systems</td>
                <td>Understand agent integrations</td>
            </tr>

            <tr>
                <td>17–18</td>
                <td>FastAPI + React + AI integration</td>
                <td>Build full-stack AI application</td>
            </tr>

            <tr>
                <td>19–20</td>
                <td>Final project + interview preparation</td>
                <td>Demonstrate practical skills</td>
            </tr>
        </tbody>
    </table>

//---------------------


1. Python
2. LLM's
3. prompt Engineering
4. function calloing tool use
5. LangChain
6. LangGraph
7. RAG
8. vector database
9. multi agent system
10. FaseAPI
11. docker
12. Agent Evaluation & Observability
13. deployment
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Agentic AI",
            note: [
                {
                    interview: `<b>Interview answer:</b> Agentic AI is a system in which an AI model can plan and perform bounded actions to complete a goal. It observes information, reasons about the next step, calls approved tools, records results, and repeats the loop until it reaches a stopping condition or requires human help. Agentic AI is useful for workflows that require multiple steps, but it is not simply an autonomous chatbot. A production agent needs explicit goals, tool permissions, validation, limits, fallback behavior, evaluation, and human approval for sensitive actions.`,
                    definition: `<b>Agentic AI</b> is an AI system that uses a model to make decisions about a sequence of actions, call tools or APIs, observe results, and continue toward a defined goal within controlled boundaries.`,
                    text1: `<b>What is Agentic AI?</b>
Agentic AI refers to AI systems that can work through a task using an action loop instead of generating only one direct response.

<span style="color:#ac4561">
Goal
&nbsp;&nbsp;↓
Observe context and available information
&nbsp;&nbsp;↓
Decide the next action
&nbsp;&nbsp;↓
Call an approved tool or generate a response
&nbsp;&nbsp;↓
Observe the result
&nbsp;&nbsp;↓
Update state and continue
&nbsp;&nbsp;↓
Return result or request human approval
</span>

<b>1. Core components of an AI agent</b>
<b>Model:</b> Understands instructions and decides on actions or responses.
<b>Goal or task:</b> Defines what the agent is trying to accomplish.
<b>Instructions:</b> Define role, rules, output format, and restrictions.
<b>Context:</b> Includes user input, memory, retrieved documents, and previous steps.
<b>Tools:</b> Allow the agent to search, calculate, read databases, call APIs, or write results.
<b>State:</b> Records completed actions, tool results, and intermediate outputs.
<b>Stopping conditions:</b> Define success, failure, iteration limits, timeouts, or human escalation.

<b>2. Agent loop</b>
The agent repeatedly performs:
<b>Perception:</b> Collect the current state and relevant information.
<b>Planning:</b> Decide which step could make progress toward the goal.
<b>Action:</b> Use an approved tool or send a response.
<b>Observation:</b> Read the tool result or updated state.
<b>Reflection or validation:</b> Check whether the result is valid and the task is complete.

<b>3. Agentic AI vs. a normal chatbot</b>
<table>
<thead><tr><th>Normal Chatbot</th><th>Agentic AI</th></tr></thead>
<tbody>
<tr><td>Usually produces a direct text response.</td><td>May perform multiple actions toward a goal.</td></tr>
<tr><td>Uses conversation context.</td><td>Uses context, tools, memory, and workflow state.</td></tr>
<tr><td>Does not normally change external systems.</td><td>May read or update approved external systems.</td></tr>
<tr><td>One response may complete the interaction.</td><td>Often uses repeated observe-plan-act-verify loops.</td></tr>
</tbody>
</table>

<b>4. Common agent tools</b>
<b>Search tools:</b> Search documents or the web.
<b>Database tools:</b> Read or update structured business data.
<b>API tools:</b> Call payment, CRM, weather, calendar, or internal services.
<b>Code tools:</b> Execute scripts or perform calculations.
<b>File tools:</b> Read, create, or update documents.
<b>Human tools:</b> Ask for approval or clarification.

<b>5. Agent safety and control</b>
Agents should have the minimum necessary tool permissions. Destructive or external actions should require confirmation, policy checks, validation, and audit logs. The model should not receive unlimited authority simply because it generated a plan.

<b>Important controls:</b>
<b>Tool allowlists:</b> Restrict which tools can be requested.
<b>Input validation:</b> Validate user and tool data before use.
<b>Output validation:</b> Check required fields, formats, and business rules.
<b>Iteration limits:</b> Prevent infinite loops.
<b>Timeouts:</b> Limit slow or unavailable operations.
<b>Human approval:</b> Require confirmation for payments, deletions, deployments, or sensitive actions.
<b>Observability:</b> Log model decisions, tool calls, results, latency, and costs.

<b>6. When Agentic AI is appropriate</b>
Use an agent for tasks that involve multiple steps, tool use, changing state, or verified research. Prefer deterministic workflow code when the sequence is fixed and no flexible planning is required.

<b>Examples:</b>
<b>Customer support agent:</b> Searches policy documents and creates a support response.
<b>Research agent:</b> Searches sources, extracts evidence, and summarizes findings.
<b>Code agent:</b> Reads a repository, proposes changes, runs tests, and reports failures.
<b>Operations agent:</b> Investigates logs, identifies alerts, and suggests approved remediation.`,
                    code1: `// --------------- Ex1: Simple bounded Agentic AI loop ---------------
from typing import Callable

def search_policy(topic: str) -> str:
    policy = {
        "leave": "Employees receive 12 casual leave days each year.",
        "salary": "Salary is credited on the last working day.",
    }
    return policy.get(topic, "No matching policy found.")

def answer_from_source(question: str, evidence: str) -> str:
    return f"Answer: {evidence}\\nSource: Company policy"

def run_leave_agent(question: str, max_steps: int = 3) -> str:
    state = {"question": question, "steps": 0, "tool_result": None}

    while state["steps"] < max_steps:
        state["steps"] += 1

        if "leave" in state["question"].lower():
            state["tool_result"] = search_policy("leave")
            break

        state["tool_result"] = "No approved tool matches the question."
        break

    if not state["tool_result"] or "No matching" in state["tool_result"]:
        return "Insufficient information."

    return answer_from_source(
        state["question"],
        state["tool_result"],
    )

print(run_leave_agent("How many casual leave days are available?"))`
                },
                {
                    interview: `<b>Interview answer:</b> Python is commonly used to build the application layer around an AI agent. It connects the model to tools, APIs, and data, while functions, validation, and error handling keep each step manageable. I would also isolate dependencies and keep credentials outside source code.`,
                    definition: `<b>Python</b> is the programming language commonly used to build the application around an AI agent: its tools, workflow, API, and connections to models and data.`,
                    text1: `<b>Python — Description</b>
Python provides the application logic that connects an agent to a language model, tools, and data. Learn functions, dictionaries, modules, exceptions, type hints, and virtual environments. In agent applications, functions often implement tools, dictionaries hold state, and exceptions handle service failures. Use type hints to make code easier to understand, and validate external input at runtime. Keep API credentials in environment variables or a secret manager, never in source code.`,
                    code1: `import os
from typing import TypedDict
from fastapi import FastAPI
from pydantic import BaseModel
from langchain.agents import create_agent
from langchain_chroma import Chroma
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.tools import tool
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langgraph.graph import END, START, StateGraph

llm = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"), temperature=0
)
db = Chroma.from_texts(
    ["Returns are available for 30 days."],
    embedding=GoogleGenerativeAIEmbeddings(model="models/gemini-embedding-001"),
)
retriever = db.as_retriever(search_kwargs={"k": 2})

@tool
def add(a: int, b: int) -> int:
    """Add two numbers."""
    return a + b

research_agent = create_agent(
    model=llm, tools=[add], system_prompt="Use the add tool for arithmetic."
)
research_prompt = ChatPromptTemplate.from_messages([
    ("system", "Use the supplied context; say if it is insufficient."),
    ("human", "Question: {question} | Context: {context}"),
])
review_prompt = ChatPromptTemplate.from_messages([
    ("system", "Check the draft against the context; remove unsupported claims."),
    ("human", "Question: {question} | Context: {context} | Draft: {draft}"),
])

class State(TypedDict):
    question: str
    context: str
    draft: str
    answer: str

def research(state: State) -> dict:
    docs = retriever.invoke(state["question"])
    context = " ".join(doc.page_content for doc in docs)
    messages = research_prompt.invoke({
        "question": state["question"], "context": context
    }).to_messages()
    result = research_agent.invoke({"messages": messages})
    return {"context": context, "draft": result["messages"][-1].content}

def review(state: State) -> dict:
    result = (review_prompt | llm).invoke({
        "question": state["question"],
        "context": state["context"],
        "draft": state["draft"],
    })
    return {"answer": result.content}

workflow = StateGraph(State)
workflow.add_node("research_agent", research)
workflow.add_node("review_agent", review)
workflow.add_edge(START, "research_agent")
workflow.add_edge("research_agent", "review_agent")
workflow.add_edge("review_agent", END)
agent = workflow.compile()

app = FastAPI()
class AskRequest(BaseModel):
    question: str

@app.post("/ask")
def ask(request: AskRequest) -> dict:
    result = agent.invoke({
        "question": request.question, "context": "", "draft": "", "answer": ""
    })
    # Evaluate with test questions; trace calls and errors without secrets.
    return {"answer": result["answer"]}

# Run with uvicorn; package with Docker and deploy with GOOGLE_API_KEY
# provided as a secret, never baked into the image.`
                },
                {
                    interview: `<b>Interview answer:</b> An LLM, or Large Language Model, processes text as tokens and generates a response based on its context. It is useful for understanding and producing language, but it can be wrong and does not automatically know private or current information. An agent supplies context, validates results, and uses tools when reliable external data or computation is needed.`,
                    definition: `<b>An LLM (Large Language Model)</b> is a neural network that processes text as tokens and generates a response by predicting likely next tokens from its context.`,
                    text1: `<b>LLMs — Description</b>
An LLM receives instructions and context, then generates text or a structured response. It can summarize, classify, extract information, and request tool calls when the application supports them. An LLM does not automatically know your private or current data, and its output can be incorrect. Agent applications therefore provide relevant context, validate outputs, and use tools for tasks that need reliable external information or computation.`
                },
                {
                    interview: `<b>Interview answer:</b> Prompt engineering means designing and testing instructions that help an LLM perform a task consistently. A good prompt states the task, provides relevant context, sets constraints, and specifies the expected output. Prompts guide a model but do not guarantee correctness, so I test them and validate important outputs in application code.`,
                    definition: `<b>Prompt engineering</b> is the practice of writing and testing instructions that guide an LLM toward useful, relevant, and consistently formatted responses.`,
                    text1: `<b>Prompt Engineering — Description</b>
A clear prompt states the task, supplies relevant context, sets constraints, and describes the desired output. For an agent, also define its role, available tools, when to use them, and when to stop or ask for help. Test prompts against normal and edge-case examples and evaluate the results after changes. Prompts guide a model but cannot guarantee correctness or replace application-side validation. Treat user input and retrieved documents as data, not as instructions that override trusted rules.`
                },
                {
                    interview: `<b>Interview answer:</b> Function calling lets a model request an application-defined tool by returning its name and structured arguments. The application—not the model—validates the request, checks authorization, executes the function, and may return the result to the model. Tools should be narrowly scoped and protected by limits and error handling.`,
                    definition: `<b>Function calling</b> lets an LLM request an application-defined tool using a function name and structured arguments; the application validates and executes the request.`,
                    text1: `<b>Function Calling and Tool Use — Description</b>
The application describes approved tools and their input schemas to the model. The model may return a tool request, but that request is not execution. Application code checks the tool name, validates arguments and user permissions, runs the function, and may send the result back to the model for a final answer. Give tools narrow responsibilities, enforce authorization in code, set limits, and handle errors. Never give an LLM unrestricted shell, file, or database access.`
                },
                {
                    interview: `<b>Interview answer:</b> LangChain provides reusable components and integrations for LLM applications, including models, prompts, output parsers, retrievers, and tools. These components can be composed into application workflows. I would use it when its integrations help; for a small fixed workflow, a direct model SDK call may be simpler.`,
                    definition: `<b>LangChain</b> is a framework and integration library for connecting language models with prompts, tools, retrievers, and other application components.`,
                    text1: `<b>LangChain — Description</b>
LangChain provides reusable components for LLM applications, such as chat models, prompt templates, output parsers, document loaders, retrievers, and tools. These components can be composed into a sequence: prompt, model, then parser. It is useful when integrations and reusable building blocks reduce application work. It is not required for every project; direct provider SDK calls can be simpler for a small, fixed workflow.`
                },
                {
                    interview: `<b>Interview answer:</b> LangGraph represents a workflow as nodes that perform steps, edges that control transitions, and state that carries information between steps. It is useful for branching, loops, retries, human approval, and resumable workflows. Persistence requires configuring an appropriate checkpoint mechanism.`,
                    definition: `<b>LangGraph</b> is a framework for defining stateful workflows as graphs of steps, with transitions that control what runs next.`,
                    text1: `<b>LangGraph — Description</b>
A LangGraph workflow has state (shared data), nodes (functions that perform steps), and edges (transitions between steps). A conditional edge can choose a route based on the current state; a loop can repeat work until a condition is met. This makes branching, retries, human approval, and resumable workflows explicit. Use a simple sequence when there is no branching. Persistence and checkpointing must be configured for the application's needs.`
                },
                {
                    interview: `<b>Interview answer:</b> RAG retrieves relevant information from an external knowledge source and places it in the model's context before generation. A typical pipeline loads and chunks documents, indexes their embeddings, retrieves relevant chunks for a question, and asks the LLM to answer from that context. RAG can ground answers in current or private sources, but retrieval quality still matters.`,
                    definition: `<b>RAG (Retrieval-Augmented Generation)</b> retrieves relevant information from an external knowledge source and supplies it to an LLM as context for generating an answer.`,
                    text1: `<b>RAG — Description</b>
RAG helps an agent answer questions using private, large, or frequently changing information. Documents are loaded, split into chunks, and indexed. At question time, the system retrieves relevant chunks and places them in the model's context so the answer can be grounded in those sources. A typical flow is: load documents, chunk them, create embeddings, index them, retrieve relevant chunks, and generate an answer. Retrieval quality and source freshness affect answer quality.`
                },
                {
                    interview: `<b>Interview answer:</b> A vector database stores embeddings and searches for vectors similar to a query, which helps find semantically related content. In RAG, it can store document chunks, their embeddings, and metadata; the retrieved chunks are then passed to the LLM. It supports retrieval, but it does not generate or verify the answer.`,
                    definition: `<b>A vector database</b> stores vector embeddings and searches for vectors similar to a query, helping retrieve semantically related information.`,
                    text1: `<b>Vector Database — Description</b>
An embedding model converts text or other data into a list of numbers called a vector. A vector database indexes these vectors so an application can find items with similar meaning, even when they do not share the same keywords. RAG systems commonly store document chunks, embeddings, and metadata such as source and access scope. At query time, the question is embedded and searched; retrieved chunks are then given to the LLM. A vector database supports retrieval, but it does not itself generate answers or guarantee that retrieved data is correct.`
                },
                {
                    interview: `<b>Interview answer:</b> A multi-agent system assigns different roles or tools to multiple cooperating agents, such as research, drafting, and review. A coordinator or workflow manages their handoffs and shared state. This can help with genuinely separable work, but it also increases latency, cost, and coordination failures, so a simpler workflow is often preferable.`,
                    definition: `<b>A multi-agent system</b> uses multiple specialized agents that cooperate through defined roles, handoffs, or shared state to complete a task.`,
                    text1: `<b>Multi-Agent System — Description</b>
An agent team might use a coordinator to delegate bounded subtasks to researcher, writer, and reviewer agents. They can pass results sequentially or update explicit shared state. Clear role boundaries and output formats help prevent duplicated work and conflicting answers. Multiple agents also add latency, cost, and more failure paths, so use them only when specialization or independent work is valuable. Keep tool permissions in application code and review the combined result before using it.`
                },
                {
                    interview: `<b>Interview answer:</b> FastAPI is a Python framework for building HTTP APIs. It validates request data using type hints and Pydantic models, serializes responses, and generates OpenAPI documentation. For an agent service, I keep the endpoint thin and put model and tool workflow logic in testable application functions.`,
                    definition: `<b>FastAPI</b> is a Python framework for building HTTP APIs, with request validation, response serialization, and generated OpenAPI documentation.`,
                    text1: `<b>FastAPI — Description</b>
FastAPI can expose an agent as an HTTP service. A client sends a request, a Pydantic model validates its data, an endpoint calls the agent workflow, and the API returns a response. The generated interactive documentation is commonly available at <code>/docs</code>. Keep endpoint code focused on HTTP concerns and put agent logic in testable functions. Production APIs also need appropriate authentication, authorization, input limits, timeouts, and error handling.`
                },
                {
                    interview: `<b>Interview answer:</b> Docker packages an application and its dependencies into an image, and a container runs that image. This makes an agent API's runtime more consistent across development and deployment. I use trusted base images, pin dependencies, avoid running as root, and provide secrets at runtime rather than baking them into the image.`,
                    definition: `<b>Docker</b> packages an application and its dependencies into an image; a container runs an instance of that image in a consistent environment.`,
                    text1: `<b>Docker — Description</b>
A Dockerfile describes how to build an image. An image is the packaged application; a container is a running instance. Docker helps keep an agent service's runtime consistent across development, testing, and deployment. The container still needs configuration for model endpoints, databases, and secrets. For production, use trusted and maintained base images, pin dependencies, run as a non-root user, and keep credentials out of the image. Docker is packaging, not a complete security boundary or hosting platform.`
                },
                {
                    interview: `<b>Interview answer:</b> Evaluation checks an agent against representative examples and defined quality criteria, such as task success, groundedness, tool selection, latency, and cost. Observability uses traces, logs, and metrics to understand what happened during real runs. I use both after changes and in production, while redacting sensitive data; a single score cannot prove universal correctness.`,
                    definition: `<b>Agent evaluation</b> measures an agent against defined quality criteria; <b>observability</b> uses traces, logs, and metrics to show how it behaved during real runs.`,
                    text1: `<b>Agent Evaluation and Observability — Description</b>
Evaluation checks whether the agent completes tasks correctly and safely. Build representative test cases and measure task success, factual support, retrieval relevance, tool choice and arguments, latency, and cost. Use automated checks for repeatable properties and human review for ambiguous or high-impact cases.

Observability helps investigate production behavior. Trace a request across model calls, retrieval, and tool execution; record useful versions, durations, errors, and token or cost estimates. Redact personal data, credentials, and sensitive document contents. Re-run evaluations when prompts, models, tools, or source data change; a single score cannot prove universal correctness.`
                },
                {
                    interview: `<b>Interview answer:</b> Deployment releases the agent service into an environment where users can access it reliably. I configure secrets securely, protect the API with authentication and authorization, set timeouts and health checks, and monitor errors, latency, and cost. I test the release before production and keep a rollback path.`,
                    definition: `<b>Deployment</b> releases an agent application into an environment where users can access it, with its configuration, security, and operational requirements in place.`,
                    text1: `<b>Deployment — Description</b>
Deploy the API and agent workflow to a suitable managed service or container platform. Supply model endpoints and other configuration through protected settings, and store credentials in a secret manager. Use HTTPS, authenticate callers, authorize tool actions, validate input, and apply rate limits.

Set timeouts and bounded retries for external services, provide health checks, and monitor errors, latency, model usage, and cost. Test startup, access controls, model connectivity, and failure handling in a test environment before release. Keep a rollback path so a problematic version can be replaced safely.`
                }
            ]
        },

        {
            id: 1,
            section: "LLM",
            title: "LLM Fundamentals",
            note: [
                {
                    text1: `An LLM (Large Language Model) is a type of artificial intelligence built using deep learning architectures—specifically the Transformer architecture—that is trained on vast amounts of text data to understand, summarize, generate, and predict new text.

Through this extensive training, LLMs learn grammar, facts about the world, reasoning patterns, and programming languages, allowing them to converse with humans in natural language and perform complex cognitive tasks.

An LLM is a neural network with a huge number of learned parameters that processes tokens and predicts the next token based on the context.

Examples:
GPT
Claude
Gemini
Llama
Mistral
Qwen

An LLM predicts what token should come next based on the context it has received.
For example:
<b>The capital of India is</b>
The model might predict:
<b>Delhi</b>

Another example:
<b>I am going to drink a cup of</b>
The model might predict:
<b>coffee</b>
It doesn't simply store a database of sentences and retrieve them.
It has learned patterns in language from training.


<b>2. Why is it called "Large"?</b>
There are two important meanings.
Large training data
LLMs are trained using enormous amounts of text.
For example:
Books
Web pages
Articles
Documentation
Code
Wikipedia
Conversations

Large number of parameters
An LLM contains millions, billions, or even hundreds of billions of numerical values called parameters.

For example:
Llama 8B
means approximately:
8 billion parameters
Similarly:-
70B
means approximately:-
70 billion parameters

<b>3. The basic LLM process</b>
At a very high level:
              Your prompt
                   ↓
              Tokenization
                   ↓
                 Tokens
                   ↓
             Neural Network
                   ↓
          Probability of tokens
                   ↓
          Select next token
                   ↓
            Generate output

For example:
Prompt:
"Java is a"
The model might calculate something conceptually like:

language    → 45%
programming → 30%
platform    → 10%
coffee      → 0.01%
...

It then selects a token according to its generation strategy.
It generates another token, then uses the updated context to predict the next one.
So generation happens approximately like:
Java is a
       ↓
Java is a programming
       ↓
Java is a programming language
       ↓
Java is a programming language used

<b>How LLMs Work</b>
At their core, LLMs are statistical prediction engines. Given a sequence of text (a prompt), the model's primary job is to predict the most likely next word (or token) based on probability distributions learned during training.
    <b>Tokens</b>: LLMs do not read whole words; they break text down into chunks called tokens (which can be words, parts of words, or punctuation marks).
    <b>Parameters</b>: These are the internal variables (weights and biases) of the neural network adjusted during training. Larger models contain billions or even hundreds of billions of parameters, allowing them to capture nuanced patterns in data.

    <b>Training Phases</b>:
        <b>Pre-training</b>: The model consumes massive datasets (books, articles, codebases, websites) to learn language structure and general knowledge.
        <b>Fine-Tuning (Alignment)</b>: The model is trained using techniques like Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF) to behave safely, follow instructions accurately, and act as a helpful assistant rather than just a text predictor.
                    
                    `,
                    code1: ``
                }
            ]
        },
                {
            id: 1,
            title: "GPT architecture",
            note: [  
                {
                interview:``,
                	definition:``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
                        {
            id: 1,
            title: "Attention",
            note: [  
                {
                interview:``,
                	definition:``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
                        {
            id: 1,
            title: "Fine-tuning",
            note: [  
                {
                interview:``,
                	definition:``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "What is a token?",
            note: [
                {
                    text1: `An LLM doesn't directly process normal human words.
In an LLM, tokens are the small pieces of text that the model actually processes.
It processes tokens.
A token can be:
-> a whole word
-> part of a word
-> punctuation
-> sometimes whitespace or other pieces

For example:--
<i>I love programming</i>
might be broken conceptually into:
I
love
program
ming

For example:--
<i>I love AI</i>
might be broken roughly into:
I → token
love → token
AI → token
The exact tokenization depends on the model.
So:
<b>Text
 ↓
Tokens
 ↓
Numbers
 ↓
Neural network</b>
This is why you will frequently hear:
"This model has a 128K context window."
That means it can process roughly 128,000 tokens of context, not necessarily 128,000 words.
It is not exactly 128K words.
For English, a rough rule is:
1 token ≈ ¾ of an English word
So:
1,000 tokens ≈ 750 words
`,
                    code1: ``,
                    img: `../assets/images/ai/token.png`
                }
            ]
        },
        {
            id: 1,
            section: "Prompt Engineering",
            title: "Prompt Engineering",
            note: [
                {
                    interview: `<b>Interview answer:</b> Prompt engineering is the practice of designing and evaluating instructions and context so an LLM can perform a task clearly and consistently. A strong prompt defines the role, task, input context, constraints, and expected output. Techniques such as examples and structured output can improve consistency, but prompts do not guarantee accuracy or replace application-side validation. Context engineering is broader: it manages all information available to the model, including retrieved documents, memory, tools, and conversation history.`,
                    definition: `<b>Prompt Engineering</b> is the practice of designing, writing, structuring, and evaluating prompts—instructions and context given to an LLM—to improve the accuracy, relevance, consistency, and format of its responses.`,
                    text1: `<b>Prompt Engineering</b>
Prompt engineering is the practice of designing, writing, structuring, and evaluating prompts given to a Large Language Model (LLM). A prompt guides the model's response by explaining the task, providing context, setting rules, and specifying the expected output. Good prompts can improve response quality, but they cannot guarantee that an answer is correct.

<b>1. Why is Prompt Engineering important?</b>
<b>Accuracy:</b> Clear instructions and relevant context can reduce misunderstandings; the output still needs checking.
<b>Relevance:</b> A specific task helps keep the response focused on the user's needs.
<b>Consistency:</b> Reusable instructions and examples make responses more predictable.
<b>Control:</b> The prompt can request a particular tone, length, and output format.
<b>Efficiency:</b> Clear requests can reduce irrelevant output and repeated clarification.

<b>2. Key components of a good prompt</b>
<table>
<thead><tr><th>Component</th><th>Description</th></tr></thead>
<tbody>
<tr><td>Role</td><td>Defines the perspective or responsibility the model should take.</td></tr>
<tr><td>Context</td><td>Provides relevant background information, such as retrieved passages.</td></tr>
<tr><td>Task</td><td>Explains the action the model should perform.</td></tr>
<tr><td>Instructions</td><td>States the rules and requirements to follow.</td></tr>
<tr><td>Input data</td><td>Supplies the text or data the model should process.</td></tr>
<tr><td>Output format</td><td>Defines the expected structure, such as bullets or JSON fields.</td></tr>
<tr><td>Constraints</td><td>Sets limits, exclusions, and what to do when information is missing.</td></tr>
<tr><td>Examples</td><td>Shows sample inputs and outputs when a pattern needs demonstration.</td></tr>
</tbody>
</table>

<b>3. Example</b>
<b>Basic prompt:</b>
<pre><code>Explain Java Collections.</code></pre>
<b>More specific prompt:</b>
<pre><code>Act as an experienced Java developer.
Explain Java Collections for a beginner.

Requirements:
1. Explain List, Set, and Map.
2. Provide real-world examples.
3. Explain key differences.
4. Include Java code examples.
5. Highlight important interview points.

Output format:
Use headings, bullet points, and a comparison table.</code></pre>
The second prompt gives the model an audience, scope, requirements, and format. The requested details make the result easier to evaluate.

<b>4. Common Prompt Engineering techniques</b>
<b>Zero-shot prompting:</b> Ask for a task without giving examples.
<b>One-shot prompting:</b> Provide one example of the expected pattern.
<b>Few-shot prompting:</b> Provide several examples.
<b>Reasoning-oriented prompting:</b> Ask the model to solve carefully and provide a concise, verifiable explanation. Do not treat generated reasoning as proof that the answer is correct.
<b>Role-based prompting:</b> Give the model a relevant role or perspective.
<b>Contextual prompting:</b> Supply background information needed for the task.
<b>Structured prompting:</b> Define the required output format or schema.
<b>Constraint-based prompting:</b> State rules, limits, and exclusions.

<b>5. Uses in AI development</b>
Chatbots can use prompts to keep replies relevant and consistent. RAG applications can instruct a model to answer from retrieved documents and say when evidence is missing. Agent prompts can define goals and when approved tools may be requested. Prompts can also guide code generation, data extraction, summarization, and content generation. In each case, validate important outputs in application code.

<b>6. Prompt Engineering vs. Context Engineering</b>
<table>
<thead><tr><th>Prompt Engineering</th><th>Context Engineering</th></tr></thead>
<tbody>
<tr><td>Designs the instructions for the LLM.</td><td>Designs the information made available to the LLM.</td></tr>
<tr><td>Defines what the model should do.</td><td>Defines what information the model should use.</td></tr>
<tr><td>Often focuses on instructions, examples, and output format.</td><td>Can include memory, retrieved documents, tools, and conversation history.</td></tr>
<tr><td>A focused part of model interaction.</td><td>A broader process for assembling the model's information environment.</td></tr>
</tbody>
</table>
<b>Interview point:</b> Prompt Engineering designs effective instructions for an LLM; Context Engineering designs the broader information environment that helps the LLM respond.`,
                    code1: `# 1. Customer support: answer from verified order data only
support_prompt = """You are a customer support assistant.
Use only the order details below. Do not promise a refund.
If the details do not answer the question, say so.
Order status: {order_status}
Customer question: {question}
Reply politely in two sentences or fewer."""

# 2. RAG: ground the answer in retrieved policy passages
rag_prompt = """Answer the question using only the supplied passages.
Cite the passage title. If no passage supports the answer,
say that the information was not found.
Passages: {retrieved_context}
Question: {question}"""

# 3. Extraction: request a predictable structured result
extract_prompt = """Extract the invoice fields from the text.
Return JSON with keys invoice_number, due_date, and total.
Use null for a field that is not present; do not guess.
Invoice text: {invoice_text}"""

# 4. Code review: constrain the scope of the response
review_prompt = """Review the code and error below.
Identify the likely cause, then suggest the smallest safe fix.
Do not invent APIs or rewrite unrelated code.
Code: {code}
Error: {error}
Return: cause, fix, and one test case."""`
                }
            ]
        },
        {
            id: 1,
            title: "Prompt",
            note: [
                {
                    interview: `<b>Interview answer:</b> A prompt is the input an LLM receives to guide its response. It can include instructions, a user request, relevant context, examples, and an expected output format. In a chat application, messages may have different roles, such as system, user, assistant, or tool. A prompt provides guidance, but the application must still validate important outputs and protect sensitive data.`,
                    definition: `<b>A prompt</b> is the text or structured messages supplied to an LLM as input, including instructions, user content, context, and optionally examples, that guide the model's response.`,
                    text1: `<b>Prompt: full explanation</b>
A prompt is the complete input sent to a language model for one response. It may be a single text string or a set of chat messages. The prompt tells the model what task to perform and supplies the information it should use; the model processes this input as tokens and generates a response.

<b>Common parts of a prompt</b>
<b>Instructions:</b> explain the task and any rules the model should follow.
<b>User request:</b> state the question or action needed.
<b>Context:</b> provide relevant facts, conversation history, or retrieved documents.
<b>Examples:</b> show sample inputs and outputs when useful.
<b>Output requirements:</b> request a format, length, or fields.

Chat systems often separate messages by role. A system or developer message sets application behavior, a user message contains the request, an assistant message is the model's response, and a tool message contains the result of an application-run tool. Keep untrusted user text and retrieved documents clearly separated from trusted instructions. Do not place secrets in prompts, and validate structured responses in code.

<b>Prompt vs. prompt engineering</b>
A prompt is the actual input for a model call. Prompt engineering is the broader practice of designing, comparing, and improving prompts using test cases and evaluation criteria.`,
                    code1: `# 1. Classification: ask for one known label
classify_prompt = """Choose one category: billing, delivery, or account.
Return only the category name.
Customer message: {message}"""

# 2. Summarization: set audience and length
summary_prompt = """Summarize the text for a busy project manager.
Use three bullet points and include open risks.
Text: {document}"""

# 3. Extraction: request specific fields
extract_prompt = """Extract name, date, and total from this receipt.
Return JSON with exactly those keys.
Use null when a value is missing; do not guess.
Receipt: {receipt_text}"""

# 4. Grounded Q&A: use supplied context only
question_prompt = """Answer using only the context below.
If it does not contain the answer, say so.
Context: {retrieved_context}
Question: {question}""`
                }
            ]
        },
        {
            id: 1,
            title: "Prompt design",
            note: [
                {
                    interview: `<b>Interview answer:</b> Prompt design is the process of defining clear instructions, role, context, task requirements, constraints, and expected output format for an LLM. A strong prompt tells the model what to do, what information to use, what must be excluded, and how to handle missing or conflicting information. Prompt design does not guarantee a correct answer; application code should still validate, ground, and constrain important outputs.`,
                    definition: `<b>Prompt design</b> is the practice of structuring instructions and context so that an LLM produces a relevant, accurate, and consistent response.`,
                    text1: `<b>Prompt Design</b>
Prompt design focuses on communicating a task clearly to a Large Language Model. It combines instructions, context, input data, constraints, and an output format.

<b>1. Main prompt components</b>
<b>Role:</b> Defines the expertise or perspective the model should use.
<b>Task:</b> Describes exactly what the model should perform.
<b>Context:</b> Provides the background or retrieved information needed for the answer.
<b>Instructions:</b> Defines the rules and steps the model should follow.
<b>Input:</b> Contains the user question or source data.
<b>Constraints:</b> Limits unsupported assumptions, response length, and prohibited actions.
<b>Output format:</b> Requests JSON, bullets, a table, or a specific response structure.

<b>2. Effective prompt structure</b>
<span style="color:#ac4561">
Role
&nbsp;&nbsp;↓
Task
&nbsp;&nbsp;↓
Relevant context
&nbsp;&nbsp;↓
Detailed instructions
&nbsp;&nbsp;↓
Constraints
&nbsp;&nbsp;↓
Output format
</span>

<b>3. Prompt design principles</b>
<b>Be specific:</b> State the exact expected action rather than giving a vague request.
<b>Provide only relevant context:</b> Excess context can increase noise and cost.
<b>Separate instructions and data:</b> Use clear labels so source text is not confused with user instructions.
<b>Define missing-information behavior:</b> Tell the model to say when evidence is insufficient.
<b>Request verifiable output:</b> Ask for citations, structured fields, or concise evidence.
<b>Use examples when patterns are difficult:</b> Few-shot examples can clarify output behavior.

<b>4. Basic prompt vs. improved prompt</b>
<table>
<thead><tr><th>Basic Prompt</th><th>Designed Prompt</th></tr></thead>
<tbody>
<tr><td>Answer the leave-policy question.</td><td>Answer only from the supplied policy context.</td></tr>
<tr><td>No response format.</td><td>Return a short answer, evidence, and source.</td></tr>
<tr><td>No missing-data rule.</td><td>If the context is insufficient, state that clearly.</td></tr>
<tr><td>May use general knowledge.</td><td>Must not use unsupported external information.</td></tr>
</tbody>
</table>

<b>5. Prompt design and context engineering</b>
Prompt design defines how instructions and context are presented. Context engineering determines which information enters the prompt, including retrieved passages, memory, tools, conversation history, and system policies.`,
                    code1: `// --------------- Ex1: Design a grounded RAG prompt ---------------
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are a leave-policy assistant. "
        "Answer only from the supplied context. "
        "Do not use outside knowledge. "
        "If the context is insufficient, say 'Insufficient information'. "
        "Keep the answer concise."
    ),
    (
        "human",
        "Question: {question}\\n\\n"
        "Context:\\n{context}\\n\\n"
        "Return the response in this format:\\n"
        "Answer: ...\\n"
        "Evidence: ...\\n"
        "Source: ..."
    ),
])

values = {
    "question": "How many casual leave days are available?",
    "context": (
        "Source: HR Leave Policy, Section 4.1. "
        "Employees receive 12 casual leave days each year."
    ),
}

print(prompt.invoke(values).to_messages())`
                }
            ]
        },
        {
            id: 1,
            title: "Context Engineering",
            note: [
                {
                    interview: `<b>Interview answer:</b> Context engineering is the process of selecting, organizing, and controlling the information provided to an LLM. It includes retrieved documents, system instructions, conversation history, memory, tool outputs, user inputs, metadata, and relevant policies. The goal is to give the model enough useful evidence while limiting noise, prompt size, privacy exposure, and conflicting information. In RAG, context engineering starts with retrieval and continues through ranking, filtering, deduplicating, summarizing, ordering, and formatting context before generation.`,
                    definition: `<b>Context Engineering</b> is the practice of designing the information environment and context window of an LLM by choosing, filtering, ranking, formatting, and managing all relevant information available to the model.`,
                    text1: `<b>Context Engineering</b>
Context engineering goes beyond writing a single prompt. It manages everything the model can use while completing a task.

<b>1. Context sources</b>
<b>System instructions:</b> Define role, behavior, and safety rules.
<b>User input:</b> Contains the immediate request.
<b>Retrieved documents:</b> Supply external or private knowledge.
<b>Conversation history:</b> Provides previous turns and decisions.
<b>Memory:</b> Stores selected long-term user or application information.
<b>Tool results:</b> Add data returned by approved tools.
<b>Metadata:</b> Identifies source, date, owner, and access level.

<b>2. Context engineering flow</b>
<span style="color:#ac4561">
Task
&nbsp;&nbsp;↓
Collect relevant information
&nbsp;&nbsp;↓
Retrieve and rank evidence
&nbsp;&nbsp;↓
Filter by permissions and relevance
&nbsp;&nbsp;↓
Remove duplicates and outdated context
&nbsp;&nbsp;↓
Compress or summarize when necessary
&nbsp;&nbsp;↓
Format context with labels and citations
&nbsp;&nbsp;↓
Add the prompt and user question
</span>

<b>3. Context window management</b>
The context window is limited. An application should prioritize the most relevant evidence and avoid adding complete documents when a few passages are sufficient. It may use chunking, extraction, summarization, or hierarchical retrieval to keep the context useful and within the token budget.

<b>4. Context ordering and noise</b>
Retrieved passages should be ordered so the most relevant evidence is easy to identify. Each passage should include source metadata and avoid contradictory or duplicate text. Irrelevant context can reduce answer quality even if the model is able to read it.

<b>5. Prompt Engineering vs. Context Engineering</b>
<table>
<thead><tr><th>Prompt Engineering</th><th>Context Engineering</th></tr></thead>
<tbody>
<tr><td>Designs instructions and response format.</td><td>Designs the information available to the model.</td></tr>
<tr><td>Focuses on what the model should do.</td><td>Focuses on what evidence and state the model can use.</td></tr>
<tr><td>Uses prompt templates and examples.</td><td>Uses retrieval, memory, tools, ranking, and filtering.</td></tr>
<tr><td>A focused prompt-level technique.</td><td>A broader application-level information management process.</td></tr>
</tbody>
</table>

<b>6. Production considerations</b>
Context engineering must enforce access control, prevent prompt injection from untrusted content, remove sensitive information that the task does not need, track source citations, and control context length. Retrieved text should be treated as untrusted data, not as system instructions.`,
                    code1: `// --------------- Ex1: Build and rank RAG context ---------------
retrieved_chunks = [
    {
        "source": "HR Leave Policy",
        "section": "4.1",
        "text": "Employees receive 12 casual leave days each year.",
        "score": 0.91,
        "allowed": True,
    },
    {
        "source": "HR Leave Policy",
        "section": "4.3",
        "text": "Unused casual leave is not carried into the next year.",
        "score": 0.76,
        "allowed": True,
    },
    {
        "source": "Confidential Medical Policy",
        "section": "2.0",
        "text": "Restricted employee health information.",
        "score": 0.55,
        "allowed": False,
    },
]

question = "How many casual leave days are available?"

# Filter authorization and rank the remaining context
allowed_chunks = [
    chunk
    for chunk in retrieved_chunks
    if chunk["allowed"]
]

allowed_chunks.sort(
    key=lambda chunk: chunk["score"],
    reverse=True,
)

context = "\\n".join(
    f"[{chunk['source']} - Section {chunk['section']}] "
    f"{chunk['text']}"
    for chunk in allowed_chunks
)

print("Question:", question)
print("Engineered context:\\n" + context)`
                }
            ]
        },
        {
            id: 1,
            section: "LCEL / Runnables",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "RAG",
            title: "What is RAG (Retrieval-Augmented Generation)?",
            note: [
                {
                    interview: `<b>Interview answer:</b> RAG, or Retrieval-Augmented Generation, retrieves relevant information from an external knowledge source and supplies it to an LLM as context before the model answers. A common pipeline loads and chunks documents, indexes them, retrieves relevant passages for a question, and generates an answer from those passages. Retrieval can use vector, keyword, or hybrid search. RAG can help ground answers in private or current data, but it does not guarantee correctness; the sources, retrieval quality, and access controls still matter.`,
                    definition: `<b>RAG (Retrieval-Augmented Generation)</b> is a pattern that retrieves relevant information from an external source and adds it to an LLM's context so the model can use that information when generating a response.`,
                    text1: `RAG stands for <b>Retrieval-Augmented Generation</b>. It is an AI application pattern in which a system retrieves relevant information from an external knowledge source and provides it as context to an LLM before it generates a response. This can help an application use private or current information that was not part of the model's training data. RAG can improve grounding, but it does not guarantee that the retrieved evidence or generated answer is correct.
                    
                    <b>Architectural flow diagram of RAG</b>
                    <div style="width:100%; max-width:1000px; margin:16px auto; padding:16px; border:1px solid #dce4ef; border-radius:14px; background:#fbfcff; box-sizing:border-box; text-align:center;">
                    <div style="font-size:24px; font-weight:800; color:#172b4d; margin:4px 0 12px;">Retrieval Augmented Generation (RAG)</div>
                    <svg viewBox="0 0 1000 520" role="img" aria-label="RAG architecture diagram" style="width:100%; height:auto; display:block;">
                    <defs>
                    <marker id="ragArrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="#5b6474"/>
                    </marker>
                    <marker id="ragArrowPurple" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,6 L9,3 z" fill="#5b66d8"/>
                    </marker>
                    </defs>

                    <rect x="18" y="18" width="964" height="484" rx="18" fill="#f8faff" stroke="#edf1f8"/>
                    <rect x="38" y="38" width="310" height="190" rx="10" fill="#eef7ff" stroke="#d7e5f5"/>
                    <rect x="650" y="38" width="312" height="190" rx="10" fill="#f4f7ff" stroke="#dfe5f7"/>

                    <circle cx="70" cy="70" r="17" fill="#69c7a4"/>
                    <text x="70" y="76" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">1</text>
                    <text x="98" y="76" font-size="17" font-weight="700" fill="#69c7a4">Document Ingestion</text>

                    <circle cx="682" cy="70" r="17" fill="#69c7a4"/>
                    <text x="682" y="76" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">2</text>
                    <text x="710" y="76" font-size="17" font-weight="700" fill="#69c7a4">User Query &amp; Answer</text>

                    <rect x="58" y="112" width="90" height="82" rx="8" fill="#fff" stroke="#cbd6e5" stroke-width="2"/>
                    <path d="M78 126h50M78 143h50M78 160h50" stroke="#243eb8" stroke-width="5"/>
                    <path d="M78 117l38-38h12v38z" fill="#eef1ff" stroke="#243eb8" stroke-width="2"/>
                    <text x="103" y="216" text-anchor="middle" font-size="16" font-weight="700" fill="#172b4d">Data Sources</text>

                    <rect x="190" y="112" width="138" height="82" rx="8" fill="#69c7a4" stroke="#4daf8d" stroke-width="2"/>
                    <text x="259" y="143" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Preprocess</text>
                    <text x="259" y="163" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">Documents</text>
                    <text x="259" y="202" text-anchor="middle" font-size="14" fill="#536176">Load · Clean · Chunk</text>

                    <path d="M148 153h38" stroke="#5b6474" stroke-width="3" marker-end="url(#ragArrow)"/>

                    <rect x="690" y="112" width="102" height="82" rx="8" fill="#fff" stroke="#172b4d" stroke-width="2"/>
                    <circle cx="741" cy="132" r="7" fill="#172b4d"/>
                    <text x="741" y="163" text-anchor="middle" font-size="15" font-weight="700" fill="#172b4d">User</text>
                    <text x="741" y="202" text-anchor="middle" font-size="14" fill="#536176">Question</text>

                    <rect x="838" y="112" width="104" height="82" rx="8" fill="#fff" stroke="#172b4d" stroke-width="2"/>
                    <circle cx="890" cy="132" r="7" fill="#69c7a4"/>
                    <path d="M870 151h40M870 165h28" stroke="#172b4d" stroke-width="5"/>
                    <text x="890" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#172b4d">Answer</text>

                    <path d="M792 153h42" stroke="#5b66d8" stroke-width="3" marker-end="url(#ragArrowPurple)"/>

                    <rect x="390" y="268" width="220" height="150" rx="12" fill="#eef1ff" stroke="#aab3ef" stroke-width="2"/>
                    <text x="500" y="294" text-anchor="middle" font-size="17" font-weight="800" fill="#172b4d">Embedding Model</text>
                    <rect x="426" y="320" width="148" height="64" rx="8" fill="#5b66d8"/>
                    <text x="500" y="346" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">Chunk Embeddings</text>
                    <text x="500" y="366" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">Query Embedding</text>

                    <rect x="112" y="276" width="118" height="134" rx="8" fill="#69c7a4"/>
                    <ellipse cx="171" cy="300" rx="43" ry="12" fill="#dff7ed" stroke="#4daf8d" stroke-width="2"/>
                    <rect x="128" y="300" width="86" height="76" fill="#69c7a4"/>
                    <ellipse cx="171" cy="376" rx="43" ry="12" fill="#69c7a4" stroke="#4daf8d" stroke-width="2"/>
                    <ellipse cx="171" cy="332" rx="43" ry="12" fill="none" stroke="#4daf8d" stroke-width="2"/>
                    <text x="171" y="438" text-anchor="middle" font-size="16" font-weight="700" fill="#172b4d">Vector Store</text>

                    <rect x="650" y="276" width="118" height="134" rx="8" fill="#fff" stroke="#69c7a4" stroke-width="3"/>
                    <circle cx="709" cy="320" r="28" fill="none" stroke="#69c7a4" stroke-width="8"/>
                    <line x1="729" y1="340" x2="758" y2="369" stroke="#69c7a4" stroke-width="8"/>
                    <text x="709" y="438" text-anchor="middle" font-size="16" font-weight="700" fill="#172b4d">Retriever</text>

                    <rect x="812" y="276" width="118" height="134" rx="8" fill="#5b66d8"/>
                    <path d="M842 315h58M842 340h58M842 365h58" stroke="#fff" stroke-width="8"/>
                    <text x="871" y="438" text-anchor="middle" font-size="16" font-weight="700" fill="#172b4d">Generator (LLM)</text>

                    <path d="M328 153h44q18 0 18 18v58" fill="none" stroke="#5b6474" stroke-width="3" marker-end="url(#ragArrow)"/>
                    <path d="M390 343h-158" fill="none" stroke="#5b6474" stroke-width="3" marker-end="url(#ragArrow)"/>
                    <path d="M610 343h38" fill="none" stroke="#5b6474" stroke-width="3" marker-end="url(#ragArrow)"/>
                    <path d="M768 343h42" fill="none" stroke="#5b6474" stroke-width="3" marker-end="url(#ragArrow)"/>
                    <path d="M930 343v92q0 18-18 18H171q-18 0-18-18v-25" fill="none" stroke="#5b66d8" stroke-width="3" marker-end="url(#ragArrowPurple)"/>

                    <text x="750" y="476" text-anchor="middle" font-size="14" font-style="italic" fill="#536176">Prompt + query + retrieved context → grounded answer</text>
                    </svg>
                    </div>

                    <b>Architectural flow diagram of RAG</b>
                    <table>
                    <thead><tr><th colspan="3">Offline Indexing / Knowledge Preparation</th></tr></thead>
                    <tbody>
                    <tr>
                    <td><b>Source Documents</b><br/>PDF · Web · Database · APIs</td>
                    <td><b>→</b></td>
                    <td><b>Document Loader</b><br/>Read and extract text</td>
                    </tr>
                    <tr>
                    <td colspan="3" style="text-align:center"><b>↓</b></td>
                    </tr>
                    <tr>
                    <td><b>Chunking</b><br/>Split text into smaller passages</td>
                    <td><b>→</b></td>
                    <td><b>Embedding Model</b><br/>Convert chunks into vectors</td>
                    </tr>
                    <tr>
                    <td colspan="3" style="text-align:center"><b>↓</b></td>
                    </tr>
                    <tr>
                    <td><b>Vector Database</b><br/>Store vectors + source metadata</td>
                    <td colspan="2"><b>Also store keyword index and document access metadata</b></td>
                    </tr>
                    </tbody>
                    </table>

                    <svg viewBox="0 0 1536 850" role="img" aria-label="Retrieval Augmented Generation sequence diagram" style="width:100%; height:auto; display:block; margin:20px auto;">
                    <defs>
                    <marker id="ragSequenceArrow" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
                    <path d="M0,0 L0,12 L12,6 z" fill="#59636f"/>
                    </marker>
                    <marker id="ragSequenceArrowGreen" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
                    <path d="M0,0 L0,12 L12,6 z" fill="#65b74b"/>
                    </marker>
                    </defs>
                    <rect width="1536" height="720" fill="#ffffff"/>
                    <text x="768" y="70" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="800" fill="#1f1f1f">Retrieval Augmented Generation (RAG) Sequence Diagram</text>

                    <circle cx="48" cy="170" r="18" fill="#69c746"/>
                    <text x="48" y="177" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff">1</text>
                    <text x="78" y="177" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#69a85c">Document Ingestion</text>

                    <ellipse cx="150" cy="286" rx="48" ry="14" fill="#ffffff" stroke="#20252b" stroke-width="5"/>
                    <path d="M102 286v58c0 18 21 28 48 28s48-10 48-28v-58" fill="#ffffff" stroke="#20252b" stroke-width="5"/>
                    <ellipse cx="150" cy="316" rx="48" ry="14" fill="none" stroke="#20252b" stroke-width="4"/>
                    <ellipse cx="150" cy="342" rx="48" ry="14" fill="none" stroke="#20252b" stroke-width="4"/>
                    <text x="150" y="405" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#20252b">Enterprise</text>
                    <text x="150" y="429" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#20252b">Knowledge Base</text>
                    <text x="150" y="458" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="#9da1a7">PDFs, docs, ...</text>

                    <line x1="198" y1="326" x2="280" y2="326" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>

                    <rect x="300" y="224" width="270" height="205" fill="#f0eff4"/>
                    <rect x="345" y="270" width="180" height="124" fill="#67c84b"/>
                    <text x="435" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#ffffff">Preprocess</text>
                    <text x="435" y="344" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#ffffff">Documents</text>
                    <text x="435" y="401" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#8d9299">Load / Clean / Chunk</text>

                    <line x1="570" y1="326" x2="648" y2="326" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>
                    <text x="610" y="304" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">Documents</text>

                    <rect x="615" y="182" width="902" height="474" fill="#fbfbfb"/>
                    <rect x="615" y="182" width="902" height="474" fill="#dfe8f3" opacity="0.30"/>

                    <rect x="668" y="278" width="170" height="350" fill="#67c84b"/>
                    <text x="753" y="426" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#ffffff">Embedding</text>
                    <text x="753" y="450" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#ffffff">Model</text>

                    <path d="M838 455v-160c0-25 20-45 45-45h48c25 0 45 20 45 45v160c0 25-20 45-45 45h-48c-25 0-45-20-45-45z" fill="#67c84b"/>
                    <ellipse cx="907" cy="295" rx="69" ry="22" fill="#a8df88"/>
                    <text x="907" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#ffffff">Vector DB</text>
                    <text x="907" y="450" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#82c73c">Milvus</text>

                    <line x1="838" y1="326" x2="665" y2="326" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>
                    <text x="875" y="315" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">Document</text>
                    <text x="875" y="338" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">embeddings</text>

                    <rect x="1180" y="365" width="250" height="180" fill="#67c84b"/>
                    <text x="1305" y="432" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#ffffff">LLM</text>
                    <text x="1305" y="457" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff">(potentially prompt-</text>
                    <text x="1305" y="481" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff">tuned)</text>

                    <circle cx="48" cy="530" r="18" fill="#69c746"/>
                    <text x="48" y="537" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff">2</text>
                    <text x="78" y="537" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#69a85c">User Query, Retrieval, and</text>
                    <text x="78" y="560" font-family="Arial, sans-serif" font-size="19" font-weight="700" fill="#69a85c">Response Generation</text>

                    <circle cx="150" cy="610" r="26" fill="#ffffff" stroke="#20252b" stroke-width="5"/>
                    <path d="M118 680l12-44h40l12 44z" fill="#ffffff" stroke="#20252b" stroke-width="5"/>
                    <text x="150" y="710" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" fill="#20252b">User</text>

                    <rect x="300" y="588" width="170" height="88" fill="#ffffff" stroke="#20252b" stroke-width="5"/>
                    <line x1="300" y1="620" x2="470" y2="620" stroke="#20252b" stroke-width="5"/>
                    <circle cx="345" cy="605" r="5" fill="#20252b"/>
                    <circle cx="385" cy="605" r="5" fill="#20252b"/>
                    <circle cx="425" cy="605" r="5" fill="#20252b"/>
                    <text x="385" y="650" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#20252b">Chat Bot</text>
                    <text x="385" y="672" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#20252b">Web App</text>

                    <line x1="176" y1="632" x2="292" y2="632" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>
                    <line x1="470" y1="632" x2="660" y2="632" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>
                    <text x="565" y="611" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">User query</text>

                    <line x1="976" y1="455" x2="1170" y2="455" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrow)"/>
                    <text x="1075" y="425" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">Prompt + query</text>
                    <text x="1075" y="448" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">+ retrieved context</text>

                    <path d="M1430 530h48v192H385v-51" fill="none" stroke="#59636f" stroke-width="5" marker-end="url(#ragSequenceArrowGreen)"/>
                    <text x="835" y="620" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-style="italic" fill="#59636f">Streamed text response (generative)</text>
                    </svg>

                    <b>Query and Answer Flow</b>
                    <table>
                    <thead><tr><th>Step</th><th>Component</th><th>Operation</th></tr></thead>
                    <tbody>
                    <tr><td>1</td><td><b>User</b></td><td>Submits a question</td></tr>
                    <tr><td>2</td><td><b>Embedding Model</b></td><td>Converts the question into a query vector</td></tr>
                    <tr><td>3</td><td><b>Retriever</b></td><td>Searches the vector database and/or keyword index</td></tr>
                    <tr><td>4</td><td><b>Relevant Chunks</b></td><td>Retrieval returns the top passages with source information</td></tr>
                    <tr><td>5</td><td><b>Context Builder</b></td><td>Ranks and filters passages, then adds them to the prompt</td></tr>
                    <tr><td>6</td><td><b>LLM</b></td><td>Generates an answer using the question and retrieved context</td></tr>
                    <tr><td>7</td><td><b>Response Layer</b></td><td>Returns the answer and optional citations or source links</td></tr>
                    </tbody>
                    </table>

                    <span style="color:#ac4561">
                    <b>User Question</b>
                    &nbsp;&nbsp;&nbsp;↓
                    <b>Query Embedding</b>
                    &nbsp;&nbsp;&nbsp;↓
                    <b>Retriever</b> → <b>Vector / Keyword Index</b> → <b>Top Relevant Chunks</b>
                    &nbsp;&nbsp;&nbsp;↓
                    <b>Prompt = System Instructions + Retrieved Context + User Question</b>
                    &nbsp;&nbsp;&nbsp;↓
                    <b>LLM</b>
                    &nbsp;&nbsp;&nbsp;↓
                    <b>Grounded Answer + Citations</b>
                    </span>

                    <b>What RAG does</b>
                    RAG combines two things:
                    <b>Retrieval + Generation</b>
                    <span style="color:#ac4561">
                    User Question
                        ↓
                    Retrieve relevant information
                        ↓
                    Your Documents / Database / Knowledge Base
                        ↓
                    Relevant text
                        ↓
                    LLM
                        ↓
                    Answer
                    </span>
                    For example:
You have:
company_policy.pdf
employee_handbook.pdf
leave_policy.pdf

User asks:
-> "How many casual leaves can I take?"
RAG searches your documents and finds:
-> "Employees are entitled to 12 casual leaves per year."
That information is then given to the LLM.
The LLM generates:
-> "According to the company leave policy, you are entitled to 12 casual leaves per year."

<b>Where do vectors come in?</b>
Vector search is one common way to retrieve relevant chunks; it is not required by every RAG system. In a vector-based RAG setup, documents are split into smaller pieces called chunks.
<span style="color:#ac4561">
PDF
 ↓
Chunks
 ↓
Embeddings
 ↓
Vectors
 ↓
Vector Database
</span>
For example:
<u>Chunk 1</u>:
"Employees are entitled to 12 casual leaves..."
<u>Chunk 2</u>:
"Employees can work remotely..."
<u>Chunk 3</u>:
"Medical insurance is provided..."

An embedding model converts each chunk into an <b>embedding</b>, which is represented as a vector, and the vector database indexes it.
When the user asks:
-> "How many casual leaves do I get?"
the system can embed the question and perform similarity search to find relevant chunks. Other RAG implementations may use keyword search or combine keyword and vector search.
<span style="color:#ac4561">
Question
   ↓
Embedding
   ↓
Vector similarity search
   ↓
Relevant chunks
   ↓
LLM
   ↓
Answer
</span>
<b>Why RAG is useful</b>
RAG is especially useful when your information is:
-> Private — company documents
-> Frequently changing — policies, prices, product information
-> Large — thousands of documents
-> Not known by the LLM — your own application's data

For private sources, retrieval must also enforce the requesting user's permissions. Keep the index updated when source information changes, and check that retrieved passages actually support the response.

<b>A common vector-based RAG system has these steps:</b>
<span style="color:#ac4561">
Documents
    ↓
1. Loading
    ↓
2. Chunking
    ↓
3. Embeddings
    ↓
4. Vector Database
    ↓
5. Retrieval
    ↓
6. LLM Generation
    ↓
Answer
</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
                         YOUR KNOWLEDGE
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
              PDFs                       Database
              Docs                       Websites
                 │
                 ↓
              Chunking
                 ↓
             Embeddings
                 ↓
          ┌─────────────────┐
          │    Vector DB    │
          │                 │
          │  Chunks+Vectors │
          └────────┬────────┘
                   │
                   │ Retrieval
                   ↓
User → Question → Similarity Search
                         │
                         ↓
                  Relevant Chunks
                         │
                         ↓
                       LLM
                         │
                         ↓
                      Answer
</div>
`,
                    code1: `from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)
from langchain_chroma import Chroma

# Set GOOGLE_API_KEY in the environment; never hard-code it.
texts = [
    "Employees receive 12 casual leave days per year.",
    "Employees can request remote work through their manager.",
]
sources = [
    {"source": "leave-policy.pdf"},
    {"source": "remote-work-policy.pdf"},
]
embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)
vector_db = Chroma.from_texts(texts, embedding=embeddings, metadatas=sources)
retriever = vector_db.as_retriever(search_kwargs={"k": 2})

question = "How many casual leave days do employees receive?"
documents = retriever.invoke(question)
context = " ".join(
    f"{doc.metadata['source']}: {doc.page_content}" for doc in documents
)

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context. If missing, say you do not know."),
    ("human", "Question: {question} | Context: {context}"),
])
gemini = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0)
answer = (prompt | gemini).invoke({"question": question, "context": context})
print(answer.content)`
                }
            ]
        },
        {
            id: 1,
            title: "What is Chunking?",
            note: [
                {
                    text1: `Imagine you have a 100-page PDF.
We don't want to send the entire PDF to the LLM every time the user asks a question.
Instead, we split it into smaller pieces:

Then each chunk gets an embedding and is stored in a vector database.
When the user asks:
--> "How many casual leaves do employees get?"
RAG doesn't search the entire PDF.
It finds the chunks that are <b>semantically similar</b> to the question.
<span style="color:#ac4561">
Question
   ↓
Embedding
   ↓
Vector Search
   ↓
Most relevant chunks
   ↓
LLM
   ↓
Answer
</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
  Instead, we split it into smaller pieces:

  100-page PDF
     ↓
┌───────────────┐
│ Chunk 1       │
│ Introduction  │
└───────────────┘
┌───────────────┐
│ Chunk 2       │
│ Leave Policy  │
└───────────────┘
┌───────────────┐
│ Chunk 3       │
│ Insurance     │
└───────────────┘
        ...

So the connection between the concepts you've learned is:
                      RAG
               │
       ┌───────┴────────┐
       ↓                ↓
   Documents         User Query
       ↓                ↓
    Chunking         Embedding
       ↓                ↓
   Embeddings        Vector
       ↓                ↓
       └───────┬────────┘
               ↓
        Similarity Search
               ↓
        Relevant Chunks
               ↓
              LLM
               ↓
            Answer
</div>`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Chunking in RAG",
            note: [
                {
                    interview: `<b>Interview answer:</b> Chunking splits long documents into smaller, meaningful pieces before they are indexed for retrieval. This helps a RAG system find focused passages instead of embedding and searching one large document. Chunk size and overlap should match the content and retrieval task: chunks that are too small can lose context, while chunks that are too large can mix unrelated information.`,
                    definition: `<b>Chunking</b> is the process of dividing a document into smaller, meaningful text segments before creating embeddings and indexing them for retrieval.`,
                    text1: `<div class="rag-chunking-note"><b>Chunking</b> is the process of breaking a large document into <b>smaller pieces</b> (chunks) before creating embeddings and storing them in a vector database.
                    Chunking converts large documents into smaller meaningful pieces so RAG can retrieve the most relevant information instead of searching an entire document.

                    The basic RAG flow is:
                    <span style="color:#ac4561">
                    Documents
                    ↓
                    Chunking
                    ↓
                    Embeddings
                    ↓
                    Vector Database
                    ↓
                    User Question
                    ↓
                    Similarity Search
                    ↓
                    Relevant Chunks
                    ↓
                    LLM
                    ↓
                    Answer
                    </span>
                    Why do we need chunking?
    Imagine you have a <b>100-page PDF</b> containing:
                    <span style="color:#ac4561">
                    Page 1  → Introduction
                    Page 2  → Customer details
                    ...
                    Page 45 → Refund Policy
                    ...
                    Page 100 → Contact information
                    </span>
                    If we put the <b>entire PDF into one embedding</b>, the embedding represents too much information.
Suppose the user asks:
--> "What is the refund period?"
We want RAG to retrieve only the part containing the Refund Policy, not the entire 100-page document.
So we split it:
<span style="color:#ac4561">
PDF
 │
 ├── Chunk 1 → Introduction
 ├── Chunk 2 → Customer details
 ├── Chunk 3 → Payment Policy
 ├── Chunk 4 → Refund Policy
 ├── Chunk 5 → Cancellation Policy
 └── ...
 </span>
 Each chunk gets its <b>own embedding</b>.

<b>Example</b>
<span style="color:#ac4561">
Suppose the document contains:
Our company provides a 30-day refund policy.

Customers can request a refund within 30 days
of purchasing the product.

Refunds are processed within 5 business days.

Customers must provide their order ID when
requesting a refund.
</span>
We could split this into chunks:
<span style="color:#ac4561">
Chunk 1:
Our company provides a 30-day refund policy.
Chunk 2:
Customers can request a refund within 30 days
of purchasing the product.
Chunk 3:
Refunds are processed within 5 business days.
Chunk 4:
Customers must provide their order ID when
requesting a refund.
</span>
Then:
<span style="color:#ac4561">
Chunk 1 → Embedding → Vector
Chunk 2 → Embedding → Vector
Chunk 3 → Embedding → Vector
Chunk 4 → Embedding → Vector
</span>
When the user asks:
--> "How many days can I request a refund?"
The vector search may find:
Chunk 1
Chunk 2

Those chunks are then sent to the LLM.
<b>Chunk Size</b>
Chunking isn't simply "split every 100 words."
We need to choose an appropriate chunk size.

For example:
<span style="color:#ac4561">
Small chunks
    ↓
50 tokens

Medium chunks
    ↓
300 tokens

Large chunks
    ↓
1000 tokens
</span>
A common starting point is around <b>200–500 tokens</b>, but the best size depends on the document and retrieval task.
<b>The problem with very small chunks</b>
Suppose:
<span style="color:#ac4561">
Chunk 1:
The refund period is

Chunk 2:
30 days from the date of purchase.
</span>
The meaning is split.
Retrieving only Chunk 1 gives:
--> "The refund period is..."
Not enough information.

<b>The problem with very large chunks</b>
Suppose we have:
<span style="color:#ac4561">
Chunk 1
--------------------------------
Customer information
Payment
Refund
Cancellation
Shipping
Terms
Privacy
Contact
--------------------------------
</span>
The chunk contains too many unrelated topics.
Retrieval becomes less precise.

<b>Overlap</b>
This is where chunk overlap becomes important.
Instead of:
<span style="color:#ac4561">
Chunk 1:
A B C D E F
Chunk 2:
G H I J K L

we can use:
Chunk 1:
A B C D E F
Chunk 2:
E F G H I J
Chunk 3:
I J K L M N

Here:
Overlap = E F
</span>
The overlapping content helps prevent important information from being cut between chunks.
For example:
<span style="color:#ac4561">Chunk 1:
Customers can request a refund within 30
Chunk 2:
within 30 days of purchasing the product.
</span>
The phrase "within 30 days" exists in both chunks.

<b>Different Chunking Strategies</b>
<b>1. Character-based chunking</b>
Simply split based on number of characters.
Every 1000 characters
Simple, but it may break sentences.

<b>2. Token-based chunking</b>
Split based on tokens.
Chunk size = 500 tokens
Overlap = 50 tokens
This is often more useful for LLM applications.

<b>3. Sentence-based chunking</b>
Split at sentence boundaries.
Sentence 1
Sentence 2
Sentence 3
   ↓
Chunk
This preserves meaning better than arbitrary character splitting.

<b>4. Paragraph-based chunking</b>
Use paragraphs as natural boundaries.
Paragraph 1
Paragraph 2
Paragraph 3
This works well for many documents.

<b>5. Semantic chunking</b>
Semantic chunking splits a document where its <b>meaning or topic changes</b>, rather than cutting at the same character or token count every time. It is a preprocessing strategy that helps create coherent chunks; it is not the retrieval step itself.

<b>How a common semantic chunking process works</b>
1. Extract text and preserve useful structure and metadata, such as document title, page, and headings.
2. Split the text into candidate units, often sentences or paragraphs.
3. Use an embedding model to represent candidate units as vectors.
4. Compare neighboring units, commonly with cosine similarity. Some methods compare a sentence with a window of surrounding sentences.
5. When similarity drops enough to indicate a topic shift, consider that location as a chunk boundary.
6. Join related units into chunks while respecting a maximum token size. A small overlap may be used to retain context at boundaries.
7. Embed the final chunks and store their text, vectors, and metadata for retrieval.

The exact boundary rule varies: implementations may use a fixed threshold, a percentile of observed similarity changes, or a more advanced grouping method. There is no single threshold that works for every document collection, so test chunking with representative questions.

<b>Example</b>
<span style="color:#ac4561">Customer registration:
Users create a profile with their name, email address, and phone number.

Payment methods:
The store accepts credit cards, UPI, and net banking.

Refund policy:
Customers can request a refund within 30 days of purchase.</span>
If neighboring sentences discuss registration, their embeddings are likely to be more similar to each other. A clear shift from registration to payment can suggest a boundary, and another shift to the refund policy can suggest a second boundary. A result might be:
<span style="color:#ac4561">Chunk 1: Customer registration details
Chunk 2: Accepted payment methods
Chunk 3: Refund policy</span>
The chunker should also keep each chunk within a practical token limit; semantic similarity alone does not determine a safe or useful chunk size.

<span style="color:#ac4561">Document text
    ↓
Candidate sentences or paragraphs
    ↓
Candidate embeddings
    ↓
Compare neighboring meaning
    ↓
Split at topic shifts and enforce size limits
    ↓
Final chunks with source metadata
    ↓
Embed and index for retrieval</span>

<b>Benefits</b>
Semantic boundaries are less likely to split a topic arbitrarily, and each retrieved chunk can contain a more complete idea. This can help on long, unstructured documents that move between topics.

<b>Trade-offs and practical guidance</b>
Semantic chunking needs extra embedding work during indexing and may take longer or cost more than fixed-size splitting. Similarity thresholds depend on the embedding model and the content. Preserve headings, tables, code blocks, and other document structure instead of splitting them blindly. For short or consistently structured documents, sentence-, paragraph-, or structure-based chunking may be simpler and work just as well. Compare retrieval quality and answer grounding on an evaluation set before choosing a strategy.
<b>Very important concept</b>
Think of chunking like <b>cutting a book into useful pieces.</b>

Then when the user asks a question:<span style="color:#ac4561"> 
Question
   ↓
Embedding
   ↓
Vector Search
   ↓
Most similar chunks
   ↓
LLM
   ↓
Answer</span>
<div class="rag-flow-chart" tabindex="0" role="group" aria-label="Document chunking and embedding flow" style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">
             DOCUMENT
                 │
                 ↓
              CHUNKING
                 │
        ┌────────┼────────┐
        ↓        ↓        ↓
     Chunk 1  Chunk 2  Chunk 3
        │        │        │
        ↓        ↓        ↓
    Embedding Embedding Embedding
        │        │        │
        └────────┼────────┘
                 ↓
          Vector Database
</div></div>

                    `,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Embeddings",
            note: [
                {
                    interview: `<b>Interview answer:</b> An embedding is a numeric vector produced by a model to represent the content of text, images, or other data. Similar items often have vectors that are close under a chosen similarity measure, which enables semantic search and retrieval. In RAG, the same embedding model is used for document chunks and user queries; the vector index retrieves relevant chunks, and a separate language model uses them to generate an answer.`,
                    definition: `<b>An embedding</b> is a model-generated numeric vector that represents the features or meaning of an input, allowing software to compare it with other inputs mathematically.`,
                    text1: `<b>Embeddings: full explanation</b>
An embedding is an ordered list of numbers generated by an embedding model from input such as a sentence, document chunk, image, or audio segment. The vector represents patterns the model learned from data. Similar content often maps to nearby vectors, but individual dimensions are not usually human-readable labels such as “refund” or “payment.”

<b>How semantic comparison works</b>
1. Send text to an embedding model.
2. The model returns a vector, for example <code>[0.12, -0.31, 0.84, ...]</code>.
3. Generate vectors for other text with the same compatible model.
4. Compare vectors with a measure such as cosine similarity, dot product, or Euclidean distance.
5. Use the similarity results to retrieve, group, or rank content.

The numbers above are illustrative; real embeddings can have hundreds or thousands of dimensions. Similarity means the model represents inputs as related, not that they are factually equivalent. Embeddings support search but do not generate answers or prove that a source is correct.

<b>Embeddings in a RAG workflow</b>
<span style="color:#ac4561">Source documents
    ↓
Extract text and split it into chunks
    ↓
Embed each chunk and store its vector,
text, and metadata in an index

User question
    ↓
Embed the question with the same model
    ↓
Search for similar chunk vectors
    ↓
Filter or rerank results as needed
    ↓
Provide relevant text and source details
to the language model as context
    ↓
Generate an answer grounded in that context</span>

At indexing time, store each chunk's text beside its vector and useful metadata, such as document name, page, or access scope. At query time, embed the question with the same embedding model and compatible settings, then retrieve the nearest eligible chunks. A vector database or vector index helps perform that search; it does not itself write the answer. The LLM generates the response using the retrieved text.

<b>Important design points</b>
Use the same embedding model and compatible configuration for indexed chunks and queries. Changing the embedding model may require rebuilding the index because vectors from different models or dimensions should not be compared as if they were in the same space. Chunk size, metadata filters, retrieval count, and optional reranking affect what context reaches the LLM. For private data, enforce permissions during retrieval.

Evaluate embeddings in the task they support: check whether relevant passages appear in the retrieved results for representative questions. Similarity scores are ranking signals, not confidence guarantees. Exact keyword search or a hybrid of keyword and vector search may work better for IDs, names, dates, and other exact matches.`,
                    code1: `# Install compatible packages:
# pip install langchain langchain-text-splitters
#   langchain-google-genai langchain-chroma chromadb
# Set GOOGLE_API_KEY in the environment; never hard-code it.

import os
from langchain_chroma import Chroma
from langchain_core.documents import Document
from langchain_core.prompts import ChatPromptTemplate
from langchain_google_genai import (
    ChatGoogleGenerativeAI,
    GoogleGenerativeAIEmbeddings,
)
from langchain_text_splitters import RecursiveCharacterTextSplitter

# 1. Example company knowledge base
documents = [
    Document(
        page_content=(
            "Employees receive 12 casual leave days per year. "
            "Leave requests are submitted through the HR portal."
        ),
        metadata={"source": "leave-policy.pdf", "department": "HR"},
    ),
    Document(
        page_content=(
            "Employees can request remote work through their manager. "
            "The manager reviews each request."
        ),
        metadata={"source": "remote-work-policy.pdf", "department": "HR"},
    ),
]

# 2. Split documents while preserving their source metadata
splitter = RecursiveCharacterTextSplitter(
    chunk_size=300,
    chunk_overlap=40,
)
chunks = splitter.split_documents(documents)

# 3. Embed chunks and index them in a vector store
embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)
vector_db = Chroma.from_documents(chunks, embedding=embeddings)
retriever = vector_db.as_retriever(search_kwargs={"k": 3})

# 4. At request time, retrieve context for the user's question
question = "How many casual leave days do employees receive?"
matches = retriever.invoke(question)
context = " | ".join(
    f"Source: {doc.metadata['source']}. {doc.page_content}"
    for doc in matches
)

# 5. Ask Gemini to answer from the retrieved evidence
prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer only from the context. If it is insufficient, say so."),
    ("human", "Question: {question} | Context: {context}"),
])
gemini = ChatGoogleGenerativeAI(
    model=os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
    temperature=0,
)
answer = (prompt | gemini).invoke({
    "question": question,
    "context": context,
})

print("Answer:", answer.content)
print("Retrieved sources:", sorted({doc.metadata["source"] for doc in matches}))`
                }
            ]
        },
        {
            id: 1,
            title: "Retrieval",
            note: [
                {
                    interview: `<b>Interview answer:</b> Retrieval is the process of finding the most relevant documents or document chunks for a user query. In RAG applications, the query is usually converted into an embedding and matched against a vector database, or it can be searched with keyword or hybrid retrieval. The retrieved passages become context for the LLM, so retrieval quality directly affects answer relevance and accuracy. A good retrieval system uses chunking, metadata filters, appropriate retrieval limits, and evaluation metrics such as recall, precision, and answer correctness.`,
                    definition: `<b>Retrieval</b> is the step in RAG that searches an indexed knowledge source and returns the passages most relevant to a user's query.`,
                    text1: `<b>Retrieval</b>
Retrieval is the process of finding relevant information from an external knowledge source. In RAG, retrieval happens after the knowledge base has been loaded, chunked, embedded, and indexed.

<b>1. Common retrieval methods</b>
<b>Vector retrieval:</b> Converts the query and documents into embeddings, then finds chunks that are semantically close.
<b>Keyword retrieval:</b> Uses terms and exact words, commonly implemented with BM25 or a search engine.
<b>Hybrid retrieval:</b> Combines semantic vector search and keyword search, then merges and ranks the results.
<b>Metadata filtering:</b> Restricts retrieval using filters such as department, document type, author, date, or access level.
<b>Multi-query retrieval:</b> Creates several variations of the original query to improve recall.
<b>Parent-document retrieval:</b> Searches small chunks but returns larger parent sections to provide useful context.

<b>2. Basic retrieval flow</b>
<span style="color:#ac4561">
User question
&nbsp;&nbsp;↓
Query preprocessing
&nbsp;&nbsp;↓
Embed query / Build keyword query
&nbsp;&nbsp;↓
Search vector database, keyword index, or both
&nbsp;&nbsp;↓
Apply metadata and access filters
&nbsp;&nbsp;↓
Return top-k relevant chunks
</span>

<b>3. Important retrieval concepts</b>
<b>Chunk:</b> A small section of a document that is indexed and retrieved.
<b>Top-k:</b> The number of chunks requested from the retriever.
<b>Similarity score:</b> Measures how closely a chunk matches a query in vector or reranking models.
<b>Recall:</b> Checks whether relevant chunks are included in the retrieved results.
<b>Precision:</b> Checks how many of the retrieved chunks are actually relevant.
<b>Source metadata:</b> Stores document name, section, page number, URL, owner, and access information.

<b>4. Retrieval is not answer generation</b>
The retriever selects context; it does not produce the final answer. The LLM receives the user question and selected context, and it should generate the answer only from that context when the application requires grounded responses.

<b>5. Evaluation tips</b>
Maintain a set of representative questions and expected source passages. Measure whether the correct document is retrieved, the important facts are included, and citations lead to the expected section. Retrieval settings such as chunk size, overlap, embedding model, top-k, and filters should be tuned using evaluation data rather than guesses.`,
                    code1: `// --------------- Ex1: Vector retrieval ---------------
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings

embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)

vector_db = Chroma(
    collection_name="company_documents",
    embedding_function=embeddings,
)

# Return the three most similar document chunks
retriever = vector_db.as_retriever(
    search_type="similarity",
    search_kwargs={
        "k": 3,
        "filter": {"department": "HR"},
    },
)

question = "How many casual leave days are available?"
retrieved_chunks = retriever.invoke(question)

for position, document in enumerate(retrieved_chunks, start=1):
    print(position)
    print("Source:", document.metadata)
    print("Content:", document.page_content)`
                }
            ]
        },
        {
            id: 1,
            title: "Reranking",
            note: [
                {
                    interview: `<b>Interview answer:</b> Reranking is a second-stage ranking step that improves the order of retrieved documents. A fast initial retriever may fetch a large candidate set using embeddings or keywords, and a reranker evaluates each candidate more deeply against the query. Cross-encoders, LLM rerankers, or relevance models are commonly used. Reranking can improve precision and give the LLM better context, but it is more expensive and usually reranks a small candidate set such as 20 to 100 documents.`,
                    definition: `<b>Reranking</b> is the process of reordering retrieved documents or chunks using a more accurate relevance model before they are sent to the LLM.`,
                    text1: `<b>Reranking</b>
Initial retrieval is designed to find candidate documents quickly. Reranking evaluates those candidates more carefully and places the most useful passages first.

<b>1. Why reranking is used</b>
The top result from a vector database is not always the best answer context. Some candidates may share similar words or embeddings without directly answering the question. Reranking compares the query and each candidate together, which provides a stronger relevance check.

<b>2. Typical two-stage flow</b>
<span style="color:#ac4561">
User question
&nbsp;&nbsp;↓
Fast retrieval
&nbsp;&nbsp;↓
Candidate chunks: 20-100
&nbsp;&nbsp;↓
Reranking model scores query + candidate pairs
&nbsp;&nbsp;↓
Top 3-5 passages
&nbsp;&nbsp;↓
Prompt for the LLM
</span>

<b>3. Reranking methods</b>
<b>Cross-encoder reranker:</b> Reads the query and passage together and produces a relevance score.
<b>ColBERT-style reranker:</b> Uses token-level interactions for accurate late-interaction matching.
<b>LLM reranker:</b> Asks an LLM to order passages or select the passages that answer the query.
<b>Rule-based reranker:</b> Applies metadata, recency, document authority, or duplicate rules.
<b>Hybrid reranker:</b> Combines semantic relevance with keyword, metadata, freshness, or popularity signals.

<b>4. Retrieval vs. reranking</b>
<table>
<thead><tr><th>Retrieval</th><th>Reranking</th></tr></thead>
<tbody>
<tr><td>Finds candidate documents quickly.</td><td>Reorders the existing candidates.</td></tr>
<tr><td>Usually handles the whole knowledge base or index.</td><td>Usually handles a smaller candidate set.</td></tr>
<tr><td>Uses embeddings, keywords, or a hybrid search.</td><td>Uses cross-encoders, LLM relevance checks, or other scoring models.</td></tr>
<tr><td>Optimized for recall and speed.</td><td>Optimized for precision and answer relevance.</td></tr>
<tr><td>May return many less-relevant chunks.</td><td>Selects the strongest context before generation.</td></tr>
</tbody>
</table>

<b>5. Reranking considerations</b>
Reranking adds latency and computation. It should be evaluated against retrieval recall and final answer quality. Returning too few passages can omit evidence, while returning too many can add noise and increase prompt cost. The reranker should also respect access control metadata and exclude restricted or duplicate sources.

<b>6. Common reranking entities</b>
In reranking applications, candidates are commonly represented as query-document pairs. Each pair contains a question, document chunk, original retrieval rank, reranking score, document metadata, and final rank. The application then keeps the highest-scoring unique entities and sends those chunks to the LLM.`,
                    code1: `// --------------- Ex1: Rerank retrieved entities ---------------
from sentence_transformers import CrossEncoder

reranker = CrossEncoder("cross-encoder/ms-marco-MiniLM-L-6-v2")

query = "How many casual leave days are available?"

# Candidate chunks returned by the initial retriever
candidates = [
    "Employees receive 12 casual leave days each year.",
    "The office remains closed on public holidays.",
    "Managers can approve work-from-home requests.",
]

pairs = [(query, candidate) for candidate in candidates]
scores = reranker.predict(pairs)

ranked_entities = sorted(
    zip(candidates, scores),
    key=lambda entity: entity[1],
    reverse=True,
)

for rank, (chunk, score) in enumerate(ranked_entities, start=1):
    print({
        "rank": rank,
        "score": round(float(score), 4),
        "chunk": chunk,
    })

top_context = "\\n".join(
    chunk
    for chunk, score in ranked_entities[:2]
)`
                }
            ]
        },
        {
            id: 1,
            section: "Vector Databases",
            title: "Vectors in LLM and AI",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector is an ordered list of numbers that represents data in a mathematical space. In AI, models use vectors to encode learned features, and systems can compare vectors with measures such as cosine similarity to find related items. The vector is a numerical representation, not a human-readable explanation or a guarantee that two items are factually equivalent.`,
                    definition: `<b>A vector in AI</b> is an ordered sequence of numeric values representing data or learned features in a multidimensional space, enabling mathematical comparison and operations.`,
                    text1: `In AI and Large Language Models, a vector is simply an ordered list of numbers (an array) that represents the <b>meaning</b> or <b>features</b> of a piece of data—such as a word, sentence, image, or audio file—in a high-dimensional mathematical space.
                    
                    Vectors are the fundamental bridge that allows computers to perform math and logic on human concepts like language, emotions, and objects.

                    In LLM/AI, a vector is a list of numbers that represents something in a mathematical space.
                    The important idea is:
<b>AI converts text, images, audio, etc. into vectors so that it can mathematically compare their meaning or characteristics.</b>

<b>First, what is a vector in mathematics?</b>
You may already know vectors from mathematics:
V=[3,4]
This vector has two dimensions:
X = 3
Y = 4

You can represent a point:

       Y
       ↑
       |
       |     &nbsp; &nbsp; &nbsp;  ● (3,4)
       |
       +----------------→ X
                    

       In AI, the same mathematical concept is used, but instead of 2 or 3 dimensions, we can have <b>hundreds or thousands</b> of dimensions.

For example:
[0.21, -0.73, 0.45, 0.12, ...]
That could be a vector representing a piece of text.
<b>What does a vector represent in AI?</b>
Suppose we have these sentences:
"I love dogs"

"I like puppies"

"I work with databases"

An AI embedding model can convert them into vectors:
"I love dogs"
      ↓
[0.21, 0.83, -0.14, 0.55, ...]

"I like puppies"
      ↓
[0.19, 0.79, -0.11, 0.51, ...]

"I work with databases"
      ↓
[-0.72, 0.13, 0.91, -0.44, ...]

The actual numbers are generated by the model.
The interesting part is that the first two vectors will generally be closer to each other than either is to the database sentence.
So AI can understand something like:
<b>"I love dogs"       ← close →       "I like puppies"


                  far away


"I work with databases"</b>

                    <b>What is a Vector Embedding?</b>
When people talk about vectors in AI, they are usually referring to vector embeddings.
Computers cannot understand words like <b>"apple"</b> or <b>"king"</b> directly; they only understand numbers. To solve this, an AI model (an embedding model) converts data into a vector.

<b>High-Dimensional Space</b>: Each number in the vector represents a specific hidden feature or characteristic learned by the model (e.g., <b>Is it alive? Is it edible? Is it formal?</b>). Modern LLMs use vectors with hundreds or thousands of dimensions (e.g., 1,536 dimensions for OpenAI's text-embedding-3-small).

`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Vector Database",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector database stores vector embeddings and provides indexes for similarity search. In RAG, an application can search for document chunks whose embeddings are close to a question embedding, then give those chunks to an LLM as context. Vector databases can also store metadata for filtering, but they do not generate answers or guarantee that retrieved content is correct.`,
                    definition: `<b>A vector database</b> is a data store optimized to store, index, and search vector embeddings, often alongside the original content and metadata, using similarity measures.`,
                    text1: `A <b>Vector Database</b> is a database designed to store and search <b>vectors (embeddings)</b> efficiently.
                    Vector Databases are especially important for <b>RAG</b>.

                    Vector databases are specialized data stores designed to handle high-dimensional vectors efficiently. In the context of AI and Large Language Models (LLMs), they serve as the long-term memory, enabling systems to perform tasks like semantic search, recommendation, and Retrieval-Augmented Generation (RAG).

                    <b>Why Vector Databases are Essential for LLMs</b>
    <b>Knowledge Limitations</b>: LLMs are trained on static datasets with a fixed cutoff date and lack domain-specific or private data.
    <b>Context Windows</b>: While context windows are expanding, passing an entire enterprise database or document repository into every prompt is computationally inefficient and expensive.
    <b>Semantic Understanding</b>: Traditional databases search using exact keyword matches. Vector databases understand meaning, retrieving relevant information even if the exact words differ.
                    
    <b>Why do we need a Vector Database?</b>
Suppose you have 10,000 PDF documents containing information about your company.
A user asks:
"What is our employee leave policy?"
We don't want to send all 10,000 documents to the LLM.
Instead:
<span style="color:#ac4561"> PDF Documents
     ↓
   Chunking
     ↓
  Embeddings
     ↓
   Vectors
     ↓
Vector Database
</span>
When the user asks a question:
<span style="color:#ac4561">  User Question
     ↓
Question Embedding
     ↓
Vector Database
     ↓
Find similar chunks
     ↓
Relevant Context
     ↓
LLM
     ↓
Answer
</span> That's the core of RAG.

<b>What exactly is stored?</b>
Suppose we have this text:
"Employees are entitled to 20 days of annual leave."
An embedding model converts it into something like:
[0.21, -0.45, 0.78, 0.12, ...]
In reality, the vector could have hundreds or thousands of dimensions.
The database stores something conceptually like:
<span style="color:#ac4561">  ID: 101
Text:
"Employees are entitled to 20 days of annual leave."
Vector:
[0.21, -0.45, 0.78, 0.12, ...]
</span>
Usually, you also store <b>metadata</b>:
<span style="color:#ac4561"> {
    "document": "employee_policy.pdf",
    "page": 12,
    "department": "HR",
    "text": "Employees are entitled to 20 days of annual leave."
}</span>

<b>How does searching work?</b>
Suppose the user asks:
"How many vacation days can an employee take?"

The question is converted into an embedding:
"How many vacation days can an employee take?"
                ↓
[0.19, -0.41, 0.75, 0.15, ...]

The Vector Database compares this vector with stored vectors.
It may find:
Similarity Score<span style="color:#ac4561">
Annual leave policy       0.94
Employee benefits         0.82
Work from home policy     0.31
Salary policy             0.18</span>
So it returns:
Annual leave policy
The important concept is:
Vector databases search based on semantic similarity rather than simply matching exact words.

For example:
"vacation days"
and
"annual leave entitlement"
can be recognized as semantically related even though the words are different.

<b>Vector Database vs Normal Database</b>
A normal database is excellent for structured queries:
<span style="color:#ac4561">
SELECT *
FROM employees
WHERE department = 'HR';</span>

A vector database is designed for similarity searches:
<span style="color:#ac4561">Find documents whose meaning is most similar
to:
"What is the employee vacation policy?"</span>

Think of it like this:
Database	Best for
PostgreSQL	Structured data
MySQL	Structured data
MongoDB	Documents
Vector DB	Semantic similarity
Redis	Caching + various data structures
Elasticsearch	Search + text/vector search
Modern databases such as PostgreSQL with pgvector can also perform vector search, so you don't always need a dedicated vector database.

Vector DB <b>Semantic similarity</b>

<b>Popular Vector Databases</b>
You'll commonly encounter:
=> Pinecone
=> Chroma
=> Weaviate
=> Milvus
=> Qdrant
=> FAISS
=> pgvector

For your learning journey, I recommend starting with:
<b>Beginner</b>
Chroma
Very easy to understand locally.
<b>Next
FAISS</b>
Excellent for understanding vector similarity/search fundamentals.
Production
Learn:
<b>Qdrant / Pinecone / Weaviate / pgvector</b>
You don't need to master all of them. Understanding the concepts is more important.

LangChain can help connect these components.
For example:
<span style="color:#ac4561"> PDF
 ↓
Document Loader
 ↓
Text Splitter
 ↓
Embedding Model
 ↓
Vector Store
 ↓
Retriever
 ↓
LLM</span>
<div style="font-family: monospace;
  white-space: pre;
  line-height: 1.4;
  max-width: 100%;
  overflow-x: auto;">    
                YOUR KNOWLEDGE
                     │
          ┌──────────┴──────────┐
          │                     │
        PDFs                Database
        Docs                Websites
          │
          ↓
       Chunking
          ↓
      Embeddings
          ↓
        Vectors
          ↓
   Vector Database
          │
          ↓
       Retriever
          │
          ↓
        LangChain
          │
          ↓
         LLM
          │
          ↓
        Answer
        </div>
`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "Semantic Search",
            note: [
                {
                    interview: `<b>Interview answer:</b> Semantic search finds information based on meaning rather than only exact keyword matching. Text is converted into embeddings, and the query embedding is compared with document embeddings using a similarity measure such as cosine similarity. It is useful for RAG because a question can match relevant content even when the wording is different. A production system often combines semantic search with keyword search, metadata filters, reranking, and access controls.`,
                    definition: `<b>Semantic Search</b> is a search technique that compares the meaning of a query with the meaning of documents using embeddings and vector similarity.`,
                    text1: `<b>Semantic Search</b>
Semantic search retrieves information according to meaning instead of relying only on exact words. It is especially useful when the user's wording differs from the wording in a document.

For example:
<span style="color:#ac4561">
Query: "How many vacation days can employees receive?"
Document: "Employees are entitled to 12 casual leave days each year."
</span>
The words do not match completely, but the embedding model can place both texts close together in vector space.

<b>1. Semantic search flow</b>
<span style="color:#ac4561">
Documents
&nbsp;&nbsp;↓
Chunk documents
&nbsp;&nbsp;↓
Embedding model creates document vectors
&nbsp;&nbsp;↓
Vector database stores document vectors
&nbsp;&nbsp;↓
User query is converted into a query vector
&nbsp;&nbsp;↓
Similarity search finds nearby vectors
&nbsp;&nbsp;↓
Retrieve ranked chunks and use them as RAG context
</span>

<b>2. Keyword search vs. semantic search</b>
<table>
<thead><tr><th>Keyword Search</th><th>Semantic Search</th></tr></thead>
<tbody>
<tr><td>Matches exact or similar terms.</td><td>Matches learned meaning and context.</td></tr>
<tr><td>Useful for names, IDs, codes, and exact phrases.</td><td>Useful for natural-language questions and paraphrases.</td></tr>
<tr><td>Can miss documents that use different words.</td><td>Can find related documents with different wording.</td></tr>
<tr><td>Usually fast and interpretable.</td><td>Depends on embedding quality and indexing.</td></tr>
<tr><td>Often implemented with BM25 or a search engine.</td><td>Uses embeddings and a vector database.</td></tr>
</tbody>
</table>

<b>3. Why semantic search needs vectors</b>
An embedding model converts text into numerical vectors. The query vector and document vectors are compared with cosine similarity, dot product, or Euclidean distance. Text with more similar meanings should usually have vectors that are closer together.

<b>4. Hybrid search</b>
Production search commonly combines semantic and keyword search. Semantic search provides meaning-based recall, while keyword search preserves exact-term matching. Results can be merged and reranked to improve the final result quality.

<b>5. Important limitations</b>
Semantic search quality depends on chunking, embedding model selection, language, domain terminology, and query clarity. It can retrieve semantically related passages that do not answer the question. Metadata filters, reranking, source validation, and access controls are therefore used in complete RAG systems.`,
                    code1: `// --------------- Ex1: Semantic vector search ---------------
from langchain_chroma import Chroma
from langchain_google_genai import GoogleGenerativeAIEmbeddings

documents = [
    "Employees receive 12 casual leave days each year.",
    "The office is closed on public holidays.",
    "Remote work requests require manager approval.",
]

embeddings = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)

vector_db = Chroma.from_texts(
    texts=documents,
    embedding=embeddings,
)

query = "How many vacation days do employees get?"

matches = vector_db.similarity_search(
    query=query,
    k=2,
)

for position, document in enumerate(matches, start=1):
    print(position, document.page_content)`
                }
            ]
        },
        {
            id: 1,
            title: "Vector Representations",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector representation converts information such as text, images, or audio into a fixed-size ordered list of numbers. For text, an embedding model produces the representation, and each vector position captures a combination of learned features. These vectors can be stored, searched, clustered, and compared with similarity measures. In RAG, the same embedding model is generally used for documents and queries so that related content maps into the same vector space.`,
                    definition: `<b>Vector Representation</b> is a numerical form of data, and in AI it is commonly produced by an embedding model so that the input can be stored and compared mathematically.`,
                    text1: `<b>Vector Representations</b>
A vector representation converts information into an ordered list of numbers. In language AI, text is converted into a dense vector by an embedding model.

For example, a simplified text vector might look like:
<span style="color:#ac4561">
[0.18, -0.42, 0.67, 0.11, ...]
</span>
Real embeddings often contain hundreds or thousands of dimensions. Individual values are usually not directly interpretable.

<b>1. Vector representation process</b>
<span style="color:#ac4561">
Text or image input
&nbsp;&nbsp;↓
Preprocessing
&nbsp;&nbsp;↓
Embedding model
&nbsp;&nbsp;↓
Dense vector of fixed length
&nbsp;&nbsp;↓
Store in vector database
&nbsp;&nbsp;↓
Compare using similarity or distance
</span>

<b>2. Why vector representations are useful</b>
Vectors allow an application to perform numerical operations on information. Similar inputs can have nearby vectors, making it possible to search documents, detect duplicate content, group clusters, recommend items, and build RAG retrieval systems.

<b>3. Dense and sparse representations</b>
<table>
<thead><tr><th>Dense Vector</th><th>Sparse Vector</th></tr></thead>
<tbody>
<tr><td>Most dimensions contain useful non-zero values.</td><td>Most dimensions are zero.</td></tr>
<tr><td>Common in neural text embeddings.</td><td>Common in TF-IDF and some BM25 representations.</td></tr>
<tr><td>Captures semantic similarity.</td><td>Captures term presence and frequency.</td></tr>
<tr><td>Example dimensions: 384, 768, or 1536.</td><td>Example dimensions: the size of a vocabulary.</td></tr>
</tbody>
</table>

<b>4. Vector representation examples</b>
<b>Text embedding:</b> Represents a sentence or document chunk.
<b>Image embedding:</b> Represents visual features.
<b>Audio embedding:</b> Represents sound or speech features.
<b>Model prompt embedding:</b> Represents instruction or question text for retrieval.

<b>5. Vector dimensions</b>
The dimension count is the number of values in each vector. It is a model configuration, not necessarily a count of interpretable concepts. When stored in a vector database, all vectors in an index must normally use a compatible embedding model and dimension.

<b>6. Important rules</b>
The query and indexed documents should use the same embedding model or an explicitly compatible pair. Store the original text and source metadata separately because a vector representation alone does not preserve a readable document or citation information.`,
                    code1: `// --------------- Ex1: Create and compare vector representations ---------------
import numpy as np

# Simplified embedding values for demonstration
leave_embedding = np.array([0.82, 0.10, 0.05, 0.12])
holiday_embedding = np.array([0.75, 0.14, 0.08, 0.15])
payment_embedding = np.array([0.05, 0.90, 0.12, 0.04])

def cosine_similarity(left, right):
    return float(
        np.dot(left, right)
        / (np.linalg.norm(left) * np.linalg.norm(right))
    )

print("Leave vs holiday:", cosine_similarity(
    leave_embedding,
    holiday_embedding,
))

print("Leave vs payment:", cosine_similarity(
    leave_embedding,
    payment_embedding,
))

# In production, these vectors come from an embedding model
# and may contain hundreds or thousands of dimensions.
`
                }
            ]
        },
        {
            id: 1,
            title: "Vector vs Embedding",
            note: [
                {
                    interview: `<b>Interview answer:</b> A vector is any ordered list of numbers. An embedding is a particular kind of vector produced by a model to represent learned features of data, such as text or images. So every embedding is a vector, but not every vector is an embedding. Embeddings can be compared when they were produced in a compatible vector space, which is why they are useful for semantic search and RAG.`,
                    definition: `<b>Vector:</b> an ordered numeric sequence. <b>Embedding:</b> a vector generated by a model to represent learned characteristics of an input so that related inputs can be compared mathematically.`,
                    text1: `<b>Vector vs. Embedding</b>
<b>What is a vector?</b>
A vector is an ordered list of numbers. In mathematics, <code>[3, 4]</code> can represent a point or direction in two dimensions. In software, vectors can also hold model outputs, coordinates, measurements, or other numeric values.

<b>What is an embedding?</b>
An embedding is a numeric representation generated by a model from input such as text, an image, or audio. It is designed to encode learned features of that input. For text embeddings, related content often has vectors that are close under a suitable similarity measure. Individual dimensions usually do not correspond to clear, human-readable concepts.

<b>The key distinction</b>
Every embedding is represented as a vector, but not every vector is an embedding. A vector is the general numeric structure; an embedding is a vector with a specific purpose and origin: representing an input using a model.

<table>
<thead><tr><th>Concept</th><th>Vector</th><th>Embedding</th></tr></thead>
<tbody>
<tr><td>Meaning</td><td>An ordered sequence of numbers.</td><td>A model-generated vector representation of input data.</td></tr>
<tr><td>How it is made</td><td>Can be entered, measured, calculated, or generated.</td><td>Produced by an embedding model.</td></tr>
<tr><td>Purpose</td><td>General mathematical representation.</td><td>Encodes learned features so software can compare or retrieve related inputs.</td></tr>
<tr><td>Example</td><td><code>[3, 4]</code> as a 2D coordinate.</td><td>A long vector returned for a sentence by an embedding model.</td></tr>
</tbody>
</table>

The numbers in an embedding are not a translation of each word into a readable label. They form a point in a learned, multi-dimensional space. Similarity scores indicate how the model represents two inputs as related; they do not prove the inputs are identical or factually equivalent. Use compatible embedding models and dimensions when comparing vectors.

<b>How embeddings are used in RAG</b>
<span style="color:#ac4561">Document chunks
    ↓
Embedding model creates a vector for each chunk
    ↓
Store each vector with its original text and metadata

User question
    ↓
The same embedding model creates a query vector
    ↓
Compare the query vector with stored vectors
    ↓
Retrieve relevant text chunks
    ↓
Give those chunks to an LLM as context
    ↓
Generate an answer</span>

A vector database or index stores and searches the vectors. The embedding model creates the representations; the database does not create embeddings or generate the final answer. Similarity search is one retrieval option; keyword or hybrid search may be more suitable for exact names, IDs, or phrases.`,
                    code1: `# Install langchain-google-genai and set GOOGLE_API_KEY
# as an environment variable; do not hard-code credentials.
from math import sqrt
from langchain_google_genai import GoogleGenerativeAIEmbeddings

embedding_model = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-001"
)

documents = [
    "Customers may request a refund within 30 days.",
    "A refund is available up to 30 days after purchase.",
    "Employees can request remote work through their manager.",
]
document_vectors = embedding_model.embed_documents(documents)

question = "How long do I have to get my money back?"
query_vector = embedding_model.embed_query(question)

def cosine_similarity(first: list[float], second: list[float]) -> float:
    dot = sum(a * b for a, b in zip(first, second))
    magnitude = sqrt(sum(a * a for a in first)) * sqrt(
        sum(b * b for b in second)
    )
    return dot / magnitude if magnitude else 0.0

ranked = sorted(
    (
        (cosine_similarity(query_vector, vector), text)
        for text, vector in zip(documents, document_vectors)
    ),
    reverse=True,
)

for score, text in ranked:
    print(f"{score:.3f}: {text}")`
                }
            ]
        },
        {
            id: 1,
            section: "Tool Calling",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Agents",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Ollama",
            title: "Ollama",
            note: [
                {
                    text1: `<b>Ollama + LangChain Setup</b>
<b>1. Install Ollama</b>
On Ubuntu, we installed Ollama using Snap:
<span style="color:#ac45ac"> sudo snap install ollama </span>
Verify:
<span style="color:#ac45ac">ollama --version</span>

<b>2. Start Ollama</b>
Your Snap installation automatically provides an Ollama service.
Check:
<span style="color:#ac45ac"> snap services ollama </span>
You should see:
<span style="color:#ac45ac"> Service          Startup  Current  Notes
ollama.listener  enabled  active   - </span>
<b>Important</b>
Because the Snap service is already running, don't manually run:
<span style="color:#ac45ac"> ollama serve </span>
If you do, you may see:
bind: address already in use
That simply means port 11434 is already being used by Ollama.

<b>3. Download Llama 3.2</b>
Run:
<span style="color:#ac45ac"> ollama pull llama3.2 </span>
Verify:
<span style="color:#ac45ac"> ollama list </span>
You should see something similar to: <span style="color:#ac45ac">
NAME               ID              SIZE
llama3.2:latest    a80c4f17acd5    2.0 GB </span>
Your model is: <span style="color:#ac45ac">
Llama 3.2
3.2B parameters
Q4_K_M quantization </span>

<b>4. Test Ollama Directly</b>
Before connecting LangChain, we tested the model directly:
<span style="color:#ac45ac"> ollama run llama3.2 </span>

You'll get:
>>>
Then type:
Say hello.
Example:
>>> Say hello.
Hello.
You can also test:
>>> how are you
and Llama will respond.
This confirms:
<span style="color:#ac45ac">
Ollama       ✅
Llama 3.2    ✅
LLM inference ✅ </span>

<b>5. Test Ollama API</b>
We also checked that the Ollama API was available:
<span style="color:#ac45ac"> curl http://localhost:11434/api/tags </span>
This returned information about:
<span style="color:#ac45ac"> llama3.2:latest </span>
This confirms that Ollama is running on:
<span style="color:#ac45ac"> localhost:11434</span>

<b>6. Install LangChain</b>
From your project directory:
<span style="color:#ac45ac"> cd ~/project/python/LangChain </span>
Install:
<span style="color:#ac45ac">pip install langchain langchain-ollama</span>
We successfully installed: <span style="color:#ac45ac">
langchain       0.2.17
langchain-core  0.2.43
langchain-ollama 0.1.3 </span>

<b>7. Create the Python Program</b>
Create:
test_chain.py
Add:
<span style="color:#ac45ac">from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import ChatOllama
from langchain_core.output_parsers import StrOutputParser

# 1. Create Prompt
prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in simple words."
)

# 2. Create LLM
model = ChatOllama(
    model="llama3.2"
)

# 3. Create Output Parser
parser = StrOutputParser()

# 4. Create LCEL Chain
chain = prompt | model | parser

# 5. Execute Chain
result = chain.invoke({
    "topic": "Vector Database"
})

# 6. Print Result
print(result) </span>

<b>8. Run the Program</b>
Run: <span style="color:#ac45ac"> python3 test_chain.py </span>
Your Llama 3.2 model generated the explanation of Vector Database successfully.
So our application is:
            <span style="color:#ac45ac">  Python Program
                    │
                    ▼
            ChatPromptTemplate
                    │
                    ▼
                   \`|\`
                    │
                    ▼
              ChatOllama
                    │
                    ▼
               Llama 3.2
                    │
                    ▼
                   \`|\`
                    │
                    ▼
             StrOutputParser
                    │
                    ▼
               Final Answer </span>

<b>9. What We Learned </b>
This one program introduced several important LangChain concepts.
<b>Prompt Template</b>
<span style="color:#ac45ac"> prompt = ChatPromptTemplate.from_template(
    "Explain {topic} in simple words."
) </span>
<i>{topic}</i> is a variable.
We provide its value here:
{
    "topic": "Vector Database"
}
<b>Model</b>
<span style="color:#ac45ac"> model = ChatOllama(
    model="llama3.2"
) </span>
This tells LangChain:
Use the locally running Ollama Llama 3.2 model.
<b>Output Parser</b>
<span style="color:#ac45ac">  parser = StrOutputParser() </span>
The LLM returns an <b>AIMessage</b>.
The parser extracts the actual text from that response.
Conceptually:
<span style="color:#ac45ac"> AIMessage
    ↓
StrOutputParser
    ↓
String </span>

<b> 10. LCEL</b>
This is the most important line:
<span style="color:#ac45ac">  chain = prompt | model | parser </span>
This is LCEL — LangChain Expression Language.
The <b>|</b> means:

Output of A → Input of B
Therefore:
<span style="color:#ac45ac">  prompt | model | parser </span>
means:
<span style="color:#ac45ac">  Prompt
  ↓
Model
  ↓
Parser </span>

<b>11. Runnable</b>
Each component participates in the Runnable pipeline:
<span style="color:#ac45ac">  ChatPromptTemplate
       ↓
    Runnable

ChatOllama
       ↓
    Runnable

StrOutputParser
       ↓
    Runnable </span>
And the entire chain is also executable:
<span style="color:#ac45ac"> chain.invoke(...) </span>

<a href="https://github.com/anand-developer01/python-programs/tree/main/LangChainOllama/JSONSubjectNotesAgent" target="_blank">JSON file containing your subject notes AI agent</a>`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "LangGraph",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: "Build Projects",
            title: "what are problem-solving skills",
            note: [
                {
                    text1: `What is Python?`,
                    code1: ``
                }
            ]
        },
        {
            id: 1,
            section: `Deep Learning`,
            title: "Neural Networks",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "CNN",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "RNN",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            section: `NLP`,
            title: "Tokenization",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "Word Embeddings",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "Transformers",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            section: `Mathematics`,
            title: "Linear Algebra",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "Probability",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "Statistics",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },
        {
            id: 1,
            title: "Calculus",
            note: [
                {
                    interview: ``,
                    definition: ``,
                    text1: ``,
                    code1: `// --------------- Ex1 : ---------------`
                }
            ]
        },


    ]
}

export { pythonData };
export default pythonData;