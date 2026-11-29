import React from 'react'
import './Skills.css'
import SkillList from '../../components/SkillList/SkillList'
import { portfolioData } from '../../data/portfolioData'

const Skills = () => {
  return (
    <>
      <div className='skill-container'>
        <SkillList skills={portfolioData.skills} />
      </div>
    </>
  )
}

export default Skills
