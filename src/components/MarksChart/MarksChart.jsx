import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksChart = ({studentsMarks}) => {

    const marksDataRes = use(studentsMarks)
    const marksData = marksDataRes.data;

    const marksChartData = marksData.map(studentsData => {
        const student = {
            id: studentsData.id,
            name: studentsData.name,
            bangla: studentsData.bangla,
            english: studentsData.english,
            math: studentsData.math,
            science: studentsData.science,
            ict: studentsData.ict,
            avg: studentsData.avg
        }
        return student;
    })

    console.log(marksChartData);
    return (
        <div>
           <BarChart width={1280} height={700} barSize={20} data={marksChartData}>
            
            <XAxis dataKey="name"></XAxis>
            <YAxis></YAxis>
            {/* <Bar dataKey="bangla" fill='yellow'></Bar> */}
            <Bar dataKey="english" fill='blue'></Bar>
            {/* <Bar dataKey="math" fill='green'></Bar> */}
            <Bar dataKey="avg" fill='orange'></Bar>
            </BarChart> 
        </div>
    );
};

export default MarksChart;