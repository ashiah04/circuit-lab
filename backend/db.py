from sqlmodel import SQLModel, Field, create_engine, Session, select
from datetime import datetime
from typing import Optional, List
import os

# Use SQLite for development
DATABASE_URL = "sqlite:///./circuitlab.db"
engine = create_engine(DATABASE_URL, echo=False, connect_args={"check_same_thread": False})

class ChatMessage(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    session_id: str
    role: str  # "system" | "user" | "assistant"
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class UserCircuit(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: Optional[str] = None  # For future user system
    title: str
    circuit_json: str  # JSON string of circuit data
    notes: Optional[str] = None
    experiment_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ExperimentTemplate(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    experiment_id: str = Field(unique=True)
    title: str
    description: str
    phase: int
    difficulty: str  # "beginner", "intermediate", "advanced"
    duration: str
    objectives: str  # JSON array as string
    theory: str
    default_circuit: str  # JSON string
    expected_results: str  # JSON string
    viva_questions: str  # JSON array as string
    created_at: datetime = Field(default_factory=datetime.utcnow)

class SimulationSession(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    circuit_id: Optional[int] = None
    session_id: str
    results_json: str
    errors: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

def init_db():
    """Initialize database and create all tables"""
    SQLModel.metadata.create_all(engine)
    # Seed initial experiment data
    seed_experiments()

def get_session():
    """Get database session"""
    with Session(engine) as session:
        yield session

def save_message(session_id: str, role: str, content: str):
    """Save chat message to database"""
    with Session(engine) as session:
        message = ChatMessage(session_id=session_id, role=role, content=content)
        session.add(message)
        session.commit()

def get_history(session_id: str, limit: int = 20) -> List[dict]:
    """Get chat history for a session"""
    with Session(engine) as session:
        stmt = select(ChatMessage).where(
            ChatMessage.session_id == session_id
        ).order_by(ChatMessage.id.desc()).limit(limit)
        
        rows = list(reversed(session.exec(stmt).all()))
        return [{"role": r.role, "content": r.content} for r in rows]

def save_circuit(title: str, circuit_json: str, notes: str = None, experiment_id: str = None, user_id: str = None):
    """Save user circuit to database"""
    with Session(engine) as session:
        circuit = UserCircuit(
            title=title,
            circuit_json=circuit_json,
            notes=notes,
            experiment_id=experiment_id,
            user_id=user_id
        )
        session.add(circuit)
        session.commit()
        return circuit.id

def get_circuit(circuit_id: int):
    """Get circuit by ID"""
    with Session(engine) as session:
        circuit = session.get(UserCircuit, circuit_id)
        return circuit

def get_user_circuits(user_id: str = None, limit: int = 50):
    """Get user circuits"""
    with Session(engine) as session:
        stmt = select(UserCircuit).order_by(UserCircuit.updated_at.desc()).limit(limit)
        if user_id:
            stmt = stmt.where(UserCircuit.user_id == user_id)
        
        circuits = session.exec(stmt).all()
        return circuits

def save_simulation_result(session_id: str, results_json: str, errors: str = None, circuit_id: int = None):
    """Save simulation results"""
    with Session(engine) as session:
        sim_session = SimulationSession(
            session_id=session_id,
            circuit_id=circuit_id,
            results_json=results_json,
            errors=errors
        )
        session.add(sim_session)
        session.commit()

def get_experiment_templates():
    """Get all experiment templates"""
    with Session(engine) as session:
        experiments = session.exec(select(ExperimentTemplate)).all()
        return experiments

def get_experiment_by_id(experiment_id: str):
    """Get experiment template by ID"""
    with Session(engine) as session:
        stmt = select(ExperimentTemplate).where(ExperimentTemplate.experiment_id == experiment_id)
        experiment = session.exec(stmt).first()
        return experiment

def seed_experiments():
    """Seed initial experiment templates"""
    with Session(engine) as session:
        # Check if experiments already exist
        existing = session.exec(select(ExperimentTemplate)).first()
        if existing:
            return
        
        experiments = [
            {
                "experiment_id": "exp-001",
                "title": "Verification of AND Gate",
                "description": "Study the behavior of AND gate and verify its truth table",
                "phase": 1,
                "difficulty": "beginner",
                "duration": "30 mins",
                "objectives": '["Understand AND gate operation", "Verify truth table", "Generate lab report"]',
                "theory": "The AND gate is a basic digital logic gate that implements logical conjunction. The output is HIGH only when all inputs are HIGH.",
                "default_circuit": '{"components":[{"id":"and-1","type":"AND","position":{"x":300,"y":200},"inputs":2,"outputs":1}],"connections":[],"inputs":{"A":{"value":0,"label":"Input A"},"B":{"value":0,"label":"Input B"}},"metadata":{"title":"Basic AND Gate","experimentId":"exp-001"}}',
                "expected_results": '{"truthTable":[{"inputs":{"A":0,"B":0},"outputs":{"Y":0}},{"inputs":{"A":0,"B":1},"outputs":{"Y":0}},{"inputs":{"A":1,"B":0},"outputs":{"Y":0}},{"inputs":{"A":1,"B":1},"outputs":{"Y":1}}]}',
                "viva_questions": '["What is the Boolean expression for AND gate?", "When does AND gate output HIGH?", "What are the applications of AND gate?", "How many transistors are needed to implement AND gate?", "What is the difference between AND and NAND gate?"]'
            },
            {
                "experiment_id": "exp-002", 
                "title": "Verification of OR Gate",
                "description": "Study the behavior of OR gate and verify its truth table",
                "phase": 1,
                "difficulty": "beginner",
                "duration": "30 mins",
                "objectives": '["Understand OR gate operation", "Verify truth table", "Compare with AND gate"]',
                "theory": "The OR gate is a digital logic gate that implements logical disjunction. The output is HIGH when any input is HIGH.",
                "default_circuit": '{"components":[{"id":"or-1","type":"OR","position":{"x":300,"y":200},"inputs":2,"outputs":1}],"connections":[],"inputs":{"A":{"value":0,"label":"Input A"},"B":{"value":0,"label":"Input B"}},"metadata":{"title":"Basic OR Gate","experimentId":"exp-002"}}',
                "expected_results": '{"truthTable":[{"inputs":{"A":0,"B":0},"outputs":{"Y":0}},{"inputs":{"A":0,"B":1},"outputs":{"Y":1}},{"inputs":{"A":1,"B":0},"outputs":{"Y":1}},{"inputs":{"A":1,"B":1},"outputs":{"Y":1}}]}',
                "viva_questions": '["What is the Boolean expression for OR gate?", "When does OR gate output LOW?", "What are the applications of OR gate?", "How is OR gate different from AND gate?", "What is inclusive OR vs exclusive OR?"]'
            },
            {
                "experiment_id": "exp-003",
                "title": "Universal Gates - NAND & NOR",
                "description": "Study universal gates and implement other gates using NAND/NOR",
                "phase": 2,
                "difficulty": "intermediate", 
                "duration": "45 mins",
                "objectives": '["Understand universal gate concept", "Implement AND using NAND", "Implement OR using NAND", "Design complex circuits"]',
                "theory": "NAND and NOR gates are called universal gates because any Boolean function can be implemented using only NAND or only NOR gates.",
                "default_circuit": '{"components":[{"id":"nand-1","type":"NAND","position":{"x":300,"y":200},"inputs":2,"outputs":1}],"connections":[],"inputs":{"A":{"value":0,"label":"Input A"},"B":{"value":0,"label":"Input B"}},"metadata":{"title":"NAND Gate","experimentId":"exp-003"}}',
                "expected_results": '{"truthTable":[{"inputs":{"A":0,"B":0},"outputs":{"Y":1}},{"inputs":{"A":0,"B":1},"outputs":{"Y":1}},{"inputs":{"A":1,"B":0},"outputs":{"Y":1}},{"inputs":{"A":1,"B":1},"outputs":{"Y":0}}]}',
                "viva_questions": '["Why are NAND and NOR called universal gates?", "How do you implement AND gate using NAND?", "What is De Morgan\'s theorem?", "Which gate requires minimum number of transistors?", "What are the advantages of NAND gate?"]'
            }
        ]
        
        for exp_data in experiments:
            experiment = ExperimentTemplate(**exp_data)
            session.add(experiment)
        
        session.commit()
        print("✅ Seeded initial experiment templates")