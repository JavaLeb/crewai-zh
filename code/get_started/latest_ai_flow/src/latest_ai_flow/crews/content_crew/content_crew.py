from pathlib import Path
from crewai.project import load_crew
from crewai import Crew # 增加这行

def kickoff_content_crew(inputs: dict):

    crew, default_inputs = load_crew(Path(__file__).with_name("crew.jsonc"))
    print(f'default_inputs={default_inputs}')
    
    return crew.kickoff(inputs={**default_inputs, **inputs})
