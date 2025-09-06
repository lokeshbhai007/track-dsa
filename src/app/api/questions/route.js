import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Question from '@/models/Question';

// GET - Fetch all questions
export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const filter = searchParams.get('filter') || 'all';
    
    let query = {};
    
    // Search functionality
    if (search) {
      query.$or = [
        { questionNumber: { $regex: search, $options: 'i' } },
        { note: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter functionality
    if (filter !== 'all') {
      if (filter === 'favorites') {
        query.isFavorite = true;
      } else {
        query.status = filter;
      }
    }
    
    const questions = await Question.find(query).sort({ createdAt: -1 });
    
    return NextResponse.json({ success: true, data: questions });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new question
export async function POST(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    const { questionNumber, note, isFavorite } = body;
    
    if (!questionNumber?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Question number is required' },
        { status: 400 }
      );
    }
    
    // Check if question already exists
    const existingQuestion = await Question.findOne({ 
      questionNumber: questionNumber.trim() 
    });
    
    if (existingQuestion) {
      // Update existing question
      existingQuestion.note = note?.trim() || '';
      existingQuestion.isFavorite = isFavorite || false;
      existingQuestion.attempts += 1;
      existingQuestion.updatedAt = new Date();
      
      await existingQuestion.save();
      
      return NextResponse.json({ 
        success: true, 
        data: existingQuestion,
        message: 'Question updated successfully'
      });
    } else {
      // Create new question
      const newQuestion = await Question.create({
        questionNumber: questionNumber.trim(),
        note: note?.trim() || '',
        isFavorite: isFavorite || false
      });
      
      return NextResponse.json({ 
        success: true, 
        data: newQuestion,
        message: 'Question created successfully'
      });
    }
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Question number already exists' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}